import express from 'express';
import multer from 'multer';
import { authenticate, AuthRequest } from '../middleware/auth.js';
import { SMSParser } from '../services/smsParser.js';
import { Categorizer } from '../services/categorizer.js';
import prisma from '../utils/prisma.js';
import { z } from 'zod';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

// Get all transactions with filters
router.get('/', authenticate, async (req: AuthRequest, res) => {
  try {
    const userId = req.userId!;
    const { categoryId, type, startDate, endDate, sort = 'date', order = 'desc', page = '1', limit = '50' } = req.query;

    const where: any = { userId };

    if (categoryId) {
      where.categoryId = categoryId as string;
    }

    if (type) {
      where.type = type as string;
    }

    if (startDate || endDate) {
      where.date = {};
      if (startDate) {
        where.date.gte = new Date(startDate as string);
      }
      if (endDate) {
        where.date.lte = new Date(endDate as string);
      }
    }

    const pageNum = parseInt(page as string, 10);
    const limitNum = parseInt(limit as string, 10);
    const skip = (pageNum - 1) * limitNum;

    const [transactions, total] = await Promise.all([
      prisma.transaction.findMany({
        where,
        include: {
          category: {
            select: {
              id: true,
              name: true,
              color: true,
            },
          },
        },
        orderBy: {
          [sort as string]: order as 'asc' | 'desc',
        },
        skip,
        take: limitNum,
      }),
      prisma.transaction.count({ where }),
    ]);

    res.json({
      transactions,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        totalPages: Math.ceil(total / limitNum),
      },
    });
  } catch (error) {
    console.error('Get transactions error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Parse a single SMS message (for paste input)
router.post('/parse', authenticate, async (req: AuthRequest, res) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ 
        error: 'Message is required and must be a string',
        transaction: null
      });
    }

    if (message.trim().length === 0) {
      return res.status(400).json({ 
        error: 'Message cannot be empty',
        transaction: null
      });
    }

    // Log the message for debugging (first 200 chars)
    console.log('Parsing message:', message.substring(0, 200));

    // Parse the message
    const parsedTransaction = SMSParser.parseLine(message);

    if (!parsedTransaction) {
      // Log what we received for debugging
      console.log('Failed to parse message. First 100 chars:', message.substring(0, 100));
      return res.status(400).json({ 
        error: 'Could not parse the message. Please ensure it follows M-Pesa SMS format. Make sure the message includes: amount (Ksh), date, and transaction ID.',
        transaction: null,
        hint: 'Example formats:\n- "RM0.00 Confirmed. You have received Ksh100.00 from JOHN DOE on 1/1/2024 at 10:30 AM. Transaction ID: ABC123XYZ"\n- "You received Ksh500.00 from JOHN DOE on 01/01/2024. Transaction ID: ABC123"',
        receivedMessage: process.env.NODE_ENV === 'development' ? message.substring(0, 200) : undefined
      });
    }

    // Serialize the transaction for JSON response (convert Date to ISO string)
    const serializedTransaction = {
      ...parsedTransaction,
      date: parsedTransaction.date.toISOString(),
    };

    res.json({
      success: true,
      transaction: serializedTransaction,
    });
  } catch (error: any) {
    console.error('Parse message error:', error);
    res.status(500).json({ 
      error: error.message || 'Internal server error',
      transaction: null
    });
  }
});

// Import a single parsed transaction
router.post('/import-single', authenticate, async (req: AuthRequest, res) => {
  try {
    const userId = req.userId!;
    const { transaction } = req.body;

    if (!transaction) {
      return res.status(400).json({ error: 'Transaction data is required' });
    }

    // Categorize the transaction
    const categoryId = await Categorizer.categorize(transaction, userId);

    // Create the transaction
    try {
      // Handle date - it might be a string or Date object
      const transactionDate = transaction.date instanceof Date 
        ? transaction.date 
        : new Date(transaction.date);

      const created = await prisma.transaction.create({
        data: {
          transactionId: transaction.transactionId,
          userId,
          amount: transaction.amount,
          date: transactionDate,
          description: transaction.description,
          party: transaction.party,
          type: transaction.type,
          categoryId: categoryId || null,
        },
        include: {
          category: {
            select: {
              id: true,
              name: true,
              color: true,
            },
          },
        },
      });

      res.json({
        message: 'Transaction imported successfully',
        transaction: created,
      });
    } catch (error: any) {
      if (error.code === 'P2002') {
        return res.status(400).json({ error: 'This transaction already exists' });
      }
      throw error;
    }
  } catch (error) {
    console.error('Import single transaction error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Import transactions from SMS file
router.post('/import', authenticate, upload.single('file'), async (req: AuthRequest, res) => {
  try {
    const userId = req.userId!;
    const file = req.file;

    if (!file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    // Convert buffer to string
    const content = file.buffer.toString('utf-8');

    // Parse SMS content
    const parsedTransactions = SMSParser.parseFile(content);

    if (parsedTransactions.length === 0) {
      return res.status(400).json({ error: 'No valid transactions found in file' });
    }

    // Categorize transactions
    const categoryMap = await Categorizer.categorizeBatch(parsedTransactions, userId);

    // Prepare transactions for insertion
    const transactionsToCreate = parsedTransactions.map(tx => ({
      transactionId: tx.transactionId,
      userId,
      amount: tx.amount,
      date: tx.date,
      description: tx.description,
      party: tx.party,
      type: tx.type,
      categoryId: categoryMap.get(tx.transactionId) || null,
    }));

    // Insert transactions (skip duplicates)
    let created = 0;
    let skipped = 0;

    for (const tx of transactionsToCreate) {
      try {
        await prisma.transaction.create({
          data: tx,
        });
        created++;
      } catch (error: any) {
        // Skip if transaction ID already exists
        if (error.code === 'P2002') {
          skipped++;
        } else {
          throw error;
        }
      }
    }

    res.json({
      message: 'Transactions imported successfully',
      created,
      skipped,
      total: parsedTransactions.length,
    });
  } catch (error) {
    console.error('Import transactions error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update transaction category
router.patch('/:id/category', authenticate, async (req: AuthRequest, res) => {
  try {
    const userId = req.userId!;
    const { id } = req.params;
    const { categoryId } = req.body;

    const schema = z.object({
      categoryId: z.string().nullable().optional(),
    });

    const { categoryId: validatedCategoryId } = schema.parse({ categoryId });

    // Verify transaction belongs to user
    const transaction = await prisma.transaction.findFirst({
      where: {
        id,
        userId,
      },
    });

    if (!transaction) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    // Update category
    const updated = await prisma.transaction.update({
      where: { id },
      data: {
        categoryId: validatedCategoryId || null,
      },
      include: {
        category: {
          select: {
            id: true,
            name: true,
            color: true,
          },
        },
      },
    });

    res.json(updated);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors });
    }
    console.error('Update transaction error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete transaction
router.delete('/:id', authenticate, async (req: AuthRequest, res) => {
  try {
    const userId = req.userId!;
    const { id } = req.params;

    // Verify transaction belongs to user
    const transaction = await prisma.transaction.findFirst({
      where: {
        id,
        userId,
      },
    });

    if (!transaction) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    await prisma.transaction.delete({
      where: { id },
    });

    res.json({ message: 'Transaction deleted successfully' });
  } catch (error) {
    console.error('Delete transaction error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;

