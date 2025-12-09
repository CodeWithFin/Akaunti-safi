import prisma from '../utils/prisma.js';
import { ParsedTransaction } from './smsParser.js';

/**
 * Categorization Engine
 * Matches transactions to categories based on keywords
 */
export class Categorizer {
  // Default keyword mappings
  private static defaultKeywords: Record<string, string[]> = {
    'Groceries': ['supermarket', 'shoprite', 'nakumatt', 'tuskys', 'naivas', 'carrefour', 'food', 'groceries'],
    'Transport': ['uber', 'bolt', 'matatu', 'bus', 'taxi', 'transport', 'fuel', 'petrol', 'diesel'],
    'Utilities': ['kplc', 'kenya power', 'water', 'electricity', 'utility', 'airtel', 'safaricom', 'telkom'],
    'Entertainment': ['netflix', 'spotify', 'cinema', 'movie', 'entertainment', 'game'],
    'Shopping': ['amazon', 'jumia', 'kilimall', 'shopping', 'mall', 'store'],
    'Other': [],
  };

  /**
   * Categorize a transaction based on description and party
   */
  static async categorize(
    transaction: ParsedTransaction,
    userId: string
  ): Promise<string | null> {
    const searchText = `${transaction.description} ${transaction.party || ''}`.toLowerCase();

    // Get user's categories
    const categories = await prisma.category.findMany({
      where: { userId },
    });

    // Check each category for keyword matches
    for (const category of categories) {
      // Get keywords for this category (could be stored in DB or use defaults)
      const keywords = this.defaultKeywords[category.name] || [];
      
      // Check if any keyword matches
      for (const keyword of keywords) {
        if (searchText.includes(keyword.toLowerCase())) {
          return category.id;
        }
      }
    }

    // Try default keyword matching
    for (const [categoryName, keywords] of Object.entries(this.defaultKeywords)) {
      const category = categories.find(c => c.name === categoryName);
      if (category) {
        for (const keyword of keywords) {
          if (searchText.includes(keyword.toLowerCase())) {
            return category.id;
          }
        }
      }
    }

    // Return "Other" category if exists
    const otherCategory = categories.find(c => c.name === 'Other');
    return otherCategory?.id || null;
  }

  /**
   * Batch categorize transactions
   */
  static async categorizeBatch(
    transactions: ParsedTransaction[],
    userId: string
  ): Promise<Map<string, string | null>> {
    const categoryMap = new Map<string, string | null>();

    for (const transaction of transactions) {
      const categoryId = await this.categorize(transaction, userId);
      categoryMap.set(transaction.transactionId, categoryId);
    }

    return categoryMap;
  }
}

