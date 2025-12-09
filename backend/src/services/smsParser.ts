export type TransactionType = 'INFLOW' | 'OUTFLOW';

export interface ParsedTransaction {
  transactionId: string;
  amount: number;
  date: Date;
  description: string;
  party?: string;
  type: TransactionType;
}

/**
 * M-Pesa SMS Parser
 * Handles various M-Pesa SMS formats
 */
export class SMSParser {
  /**
   * Parse a single M-Pesa SMS line
   */
  static parseLine(line: string): ParsedTransaction | null {
    if (!line || line.trim().length === 0) {
      return null;
    }

    // Remove extra whitespace and normalize
    const cleaned = line.trim().replace(/\s+/g, ' ');

    // Pattern 0: Transaction ID at start (newer M-Pesa format)
    // "TL9520GT5I Confirmed. Ksh30.00 sent to fredrick waithira on 9/12/25 at 7:19 AM. New M-PESA balance is Ksh2,586.66."
    const pattern0 = /^([A-Z0-9]+)\s+Confirmed\.\s+Ksh([\d,]+\.?\d*)\s+(sent|received|paid|withdrawn)\s+(?:to|from)\s+([A-Za-z0-9\s]+?)\s+on\s+(\d{1,2}\/\d{1,2}\/\d{2,4})\s+at\s+(\d{1,2}:\d{2}\s*(?:AM|PM))/i;

    // Pattern 1: Standard M-Pesa format (more flexible)
    // "RM0.00 Confirmed. You have received Ksh100.00 from JOHN DOE 254712345678 on 1/1/2024 at 10:30 AM. New M-PESA balance is Ksh500.00. Transaction cost, Ksh0.00. Transaction ID: ABC123XYZ"
    const pattern1 = /(?:RM|Confirmed\.?)\s*.*?(?:received|sent|paid|withdrawn|paid to|sent to)\s*Ksh([\d,]+\.?\d*)\s*(?:from|to)\s*([A-Z0-9\s]+?)\s*(?:\d{10,12})?\s*on\s*(\d{1,2}\/\d{1,2}\/\d{2,4})\s*(?:at\s*)?(\d{1,2}:\d{2}\s*(?:AM|PM))?.*?(?:Transaction\s*(?:ID|code|id):\s*|Txn\s*(?:ID|id):\s*)([A-Z0-9]+)/i;

    // Pattern 1b: Without explicit "on" - more flexible date matching
    const pattern1b = /(?:RM|Confirmed\.?)\s*.*?(?:received|sent|paid|withdrawn|paid to|sent to)\s*Ksh([\d,]+\.?\d*)\s*(?:from|to)\s*([A-Z0-9\s]+?)\s*(?:\d{10,12})?\s*(?:on\s*)?(\d{1,2}\/\d{1,2}\/\d{2,4})\s*(?:at\s*)?(\d{1,2}:\d{2}\s*(?:AM|PM))?.*?(?:Transaction\s*(?:ID|code|id):\s*|Txn\s*(?:ID|id):\s*)([A-Z0-9]+)/i;

    // Pattern 2: Simplified format (more flexible)
    // "You received Ksh1,000.00 from JOHN DOE on 01/01/2024. Transaction ID: ABC123XYZ"
    const pattern2 = /(?:You\s+)?(received|sent|paid|withdrawn|paid to|sent to)\s+Ksh([\d,]+\.?\d*)\s*(?:from|to)\s*([A-Z0-9\s]+?)\s*(?:on|dated)\s*(\d{1,2}\/\d{1,2}\/\d{2,4}).*?(?:Transaction\s*(?:ID|code|id):\s*|Txn\s*(?:ID|id):\s*)([A-Z0-9]+)/i;

    // Pattern 3: Alternative format with date first
    // "01/01/2024 10:30 AM - You received Ksh500.00 from JOHN DOE. Txn ID: ABC123"
    const pattern3 = /(\d{1,2}\/\d{1,2}\/\d{2,4})\s*(\d{1,2}:\d{2}\s*(?:AM|PM))?\s*[-–]\s*(?:You\s+)?(received|sent|paid|withdrawn|paid to|sent to)\s+Ksh([\d,]+\.?\d*)\s*(?:from|to)\s*([A-Z0-9\s]+?)(?:\.|,).*?(?:Transaction\s*(?:ID|code|id):\s*|Txn\s*(?:ID|id):\s*)([A-Z0-9]+)/i;

    // Pattern 4: Very simple format without explicit transaction ID (try to extract from message)
    // "You received Ksh500.00 from JOHN DOE on 1/1/2024"
    const pattern4 = /(?:You\s+)?(received|sent|paid|withdrawn|paid to|sent to)\s+Ksh([\d,]+\.?\d*)\s*(?:from|to)\s*([A-Z0-9\s]+?)\s*(?:on|dated)\s*(\d{1,2}\/\d{1,2}\/\d{2,4})/i;

    let match: RegExpMatchArray | null = null;
    let type: TransactionType;
    let amount: number;
    let party: string | undefined;
    let dateStr: string;
    let timeStr: string | undefined;
    let transactionId: string;

    // Try pattern 0 (transaction ID at start)
    match = cleaned.match(pattern0);
    if (match) {
      transactionId = match[1];
      amount = parseFloat(match[2].replace(/,/g, ''));
      const action = match[3].toLowerCase();
      type = action === 'received' ? 'INFLOW' : 'OUTFLOW';
      party = match[4].trim();
      dateStr = match[5];
      timeStr = match[6];
    } else {
      // Try pattern 1
      match = cleaned.match(pattern1);
      if (match) {
        amount = parseFloat(match[1].replace(/,/g, ''));
        party = match[2].trim();
        dateStr = match[3];
        timeStr = match[4];
        transactionId = match[5];
        type = cleaned.toLowerCase().includes('received') ? 'INFLOW' : 'OUTFLOW';
      } else {
        // Try pattern 1b (more flexible)
        match = cleaned.match(pattern1b);
        if (match) {
          amount = parseFloat(match[1].replace(/,/g, ''));
          party = match[2].trim();
          dateStr = match[3];
          timeStr = match[4];
          transactionId = match[5];
          type = cleaned.toLowerCase().includes('received') ? 'INFLOW' : 'OUTFLOW';
        } else {
          // Try pattern 2
          match = cleaned.match(pattern2);
          if (match) {
            const action = match[1].toLowerCase();
            type = action === 'received' ? 'INFLOW' : 'OUTFLOW';
            amount = parseFloat(match[2].replace(/,/g, ''));
            party = match[3].trim();
            dateStr = match[4];
            transactionId = match[5];
          } else {
            // Try pattern 3
            match = cleaned.match(pattern3);
            if (match) {
              dateStr = match[1];
              timeStr = match[2];
              const action = match[4].toLowerCase();
              type = action === 'received' ? 'INFLOW' : 'OUTFLOW';
              amount = parseFloat(match[5].replace(/,/g, ''));
              party = match[6].trim();
              transactionId = match[7];
            } else {
              // Try pattern 4 (simple format without explicit transaction ID)
              match = cleaned.match(pattern4);
              if (match) {
                const action = match[1].toLowerCase();
                type = action === 'received' ? 'INFLOW' : 'OUTFLOW';
                amount = parseFloat(match[2].replace(/,/g, ''));
                party = match[3].trim();
                dateStr = match[4];
                // Generate a transaction ID from timestamp and amount if not found
                transactionId = `TXN${Date.now()}${Math.floor(amount)}`;
              } else {
                return null;
              }
            }
          }
        }
      }
    }

    // Parse date
    const date = this.parseDate(dateStr, timeStr);

    // Build description
    const description = `${type === 'INFLOW' ? 'Received' : 'Sent'} Ksh${amount.toFixed(2)}${party ? ` from ${party}` : ''}`;

    return {
      transactionId,
      amount,
      date,
      description,
      party,
      type,
    };
  }

  /**
   * Parse date string to Date object
   */
  static parseDate(dateStr: string, timeStr?: string): Date {
    // Handle date formats: DD/MM/YYYY, DD/MM/YY, MM/DD/YYYY
    const dateParts = dateStr.split('/');
    let day: number, month: number, year: number;

    if (dateParts.length === 3) {
      // Try to determine format (assume DD/MM/YYYY for M-Pesa)
      day = parseInt(dateParts[0], 10);
      month = parseInt(dateParts[1], 10) - 1; // Month is 0-indexed
      year = parseInt(dateParts[2], 10);
      
      // Handle 2-digit years
      if (year < 100) {
        year = year < 50 ? 2000 + year : 1900 + year;
      }
    } else {
      throw new Error(`Invalid date format: ${dateStr}`);
    }

    // Parse time if provided
    let hours = 0, minutes = 0;
    if (timeStr) {
      const timeMatch = timeStr.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
      if (timeMatch) {
        hours = parseInt(timeMatch[1], 10);
        minutes = parseInt(timeMatch[2], 10);
        const period = timeMatch[3].toUpperCase();
        
        if (period === 'PM' && hours !== 12) {
          hours += 12;
        } else if (period === 'AM' && hours === 12) {
          hours = 0;
        }
      }
    }

    return new Date(year, month, day, hours, minutes);
  }

  /**
   * Parse multiple lines from a file
   */
  static parseFile(content: string): ParsedTransaction[] {
    const lines = content.split('\n');
    const transactions: ParsedTransaction[] = [];

    for (const line of lines) {
      const parsed = this.parseLine(line);
      if (parsed) {
        transactions.push(parsed);
      }
    }

    return transactions;
  }
}
