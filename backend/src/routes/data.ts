import express from 'express';
import { authenticate, AuthRequest } from '../middleware/auth.js';
import prisma from '../utils/prisma.js';
type TransactionType = 'INFLOW' | 'OUTFLOW';

const router = express.Router();

// Get summary data (KPIs)
router.get('/summary', authenticate, async (req: AuthRequest, res) => {
  try {
    const userId = req.userId!;
    const { period = 'month' } = req.query;

    // Calculate date range based on period
    const now = new Date();
    let startDate: Date;

    switch (period) {
      case 'week':
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case 'month':
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        break;
      case 'quarter':
        const quarter = Math.floor(now.getMonth() / 3);
        startDate = new Date(now.getFullYear(), quarter * 3, 1);
        break;
      case 'year':
        startDate = new Date(now.getFullYear(), 0, 1);
        break;
      default:
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
    }

    // Get transactions in period
    const transactions = await prisma.transaction.findMany({
      where: {
        userId,
        date: {
          gte: startDate,
          lte: now,
        },
      },
    });

    // Calculate totals
    const totalIncome = transactions
      .filter(tx => tx.type === 'INFLOW')
      .reduce((sum, tx) => sum + Number(tx.amount), 0);

    const totalSpending = transactions
      .filter(tx => tx.type === 'OUTFLOW')
      .reduce((sum, tx) => sum + Number(tx.amount), 0);

    const netFlow = totalIncome - totalSpending;

    res.json({
      period,
      startDate,
      endDate: now,
      totalIncome,
      totalSpending,
      netFlow,
      transactionCount: transactions.length,
    });
  } catch (error) {
    console.error('Get summary error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get spending breakdown by category
router.get('/breakdown', authenticate, async (req: AuthRequest, res) => {
  try {
    const userId = req.userId!;
    const { period = 'month', type = 'OUTFLOW' } = req.query;

    // Calculate date range
    const now = new Date();
    let startDate: Date;

    switch (period) {
      case 'week':
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case 'month':
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        break;
      case 'quarter':
        const quarter = Math.floor(now.getMonth() / 3);
        startDate = new Date(now.getFullYear(), quarter * 3, 1);
        break;
      case 'year':
        startDate = new Date(now.getFullYear(), 0, 1);
        break;
      default:
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
    }

    // Get transactions
    const transactions = await prisma.transaction.findMany({
      where: {
        userId,
        type: type as TransactionType,
        date: {
          gte: startDate,
          lte: now,
        },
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

    // Group by category
    const breakdown: Record<string, { name: string; amount: number; color: string; count: number }> = {};

    for (const tx of transactions) {
      const categoryId = tx.categoryId || 'uncategorized';
      const categoryName = tx.category?.name || 'Uncategorized';
      const categoryColor = tx.category?.color || '#6b7280';

      if (!breakdown[categoryId]) {
        breakdown[categoryId] = {
          name: categoryName,
          amount: 0,
          color: categoryColor,
          count: 0,
        };
      }

      breakdown[categoryId].amount += Number(tx.amount);
      breakdown[categoryId].count += 1;
    }

    const result = Object.values(breakdown).sort((a, b) => b.amount - a.amount);

    res.json({
      period,
      type,
      breakdown: result,
    });
  } catch (error) {
    console.error('Get breakdown error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get historical trend (monthly net flow)
router.get('/trend', authenticate, async (req: AuthRequest, res) => {
  try {
    const userId = req.userId!;
    const { months = '12' } = req.query;

    const monthsCount = parseInt(months as string, 10);
    const now = new Date();
    const startDate = new Date(now.getFullYear(), now.getMonth() - monthsCount, 1);

    // Get all transactions
    const transactions = await prisma.transaction.findMany({
      where: {
        userId,
        date: {
          gte: startDate,
          lte: now,
        },
      },
    });

    // Group by month
    const monthlyData: Record<string, { income: number; spending: number; net: number }> = {};

    for (const tx of transactions) {
      const monthKey = `${tx.date.getFullYear()}-${String(tx.date.getMonth() + 1).padStart(2, '0')}`;

      if (!monthlyData[monthKey]) {
        monthlyData[monthKey] = { income: 0, spending: 0, net: 0 };
      }

      if (tx.type === 'INFLOW') {
        monthlyData[monthKey].income += Number(tx.amount);
      } else {
        monthlyData[monthKey].spending += Number(tx.amount);
      }
    }

    // Calculate net and format
    const trend = Object.entries(monthlyData)
      .map(([month, data]) => ({
        month,
        income: data.income,
        spending: data.spending,
        net: data.income - data.spending,
      }))
      .sort((a, b) => a.month.localeCompare(b.month));

    res.json({
      months: monthsCount,
      trend,
    });
  } catch (error) {
    console.error('Get trend error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;

