# Akaunti Safi Backend

Express.js REST API for the Akaunti Safi finance tracker.

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new user account
- `POST /api/auth/signin` - Sign in existing user

### Transactions
- `GET /api/transactions` - Get all transactions (with filters)
- `POST /api/transactions/import` - Import transactions from SMS file
- `PATCH /api/transactions/:id/category` - Update transaction category
- `DELETE /api/transactions/:id` - Delete transaction

### Data
- `GET /api/data/summary?period=month` - Get summary KPIs
- `GET /api/data/breakdown?period=month&type=OUTFLOW` - Get spending breakdown by category
- `GET /api/data/trend?months=12` - Get historical trend data

### Categories
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create new category
- `PATCH /api/categories/:id` - Update category
- `DELETE /api/categories/:id` - Delete category

## SMS Parser

The SMS parser supports multiple M-Pesa SMS formats and extracts:
- Transaction ID
- Amount
- Date and time
- Party (sender/receiver)
- Transaction type (INFLOW/OUTFLOW)

## Categorization

Transactions are automatically categorized based on keywords in the description. Default categories include:
- Groceries
- Transport
- Utilities
- Entertainment
- Shopping
- Other

