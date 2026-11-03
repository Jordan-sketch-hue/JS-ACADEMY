import type { Course } from '../courses'

const CC_BK_OBJ = 'Master the core skills of a professional bookkeeper â€” financial records, QuickBooks, bank reconciliation, AP/AR, month-end close, financial statements, and AI-powered workflows â€” so you can land and excel at a remote bookkeeping role.'

export const crashBookkeepingCourses: Course[] = [
  {
    id: 'cc-bk-m01', track: 'crash', title: 'Foundations of Bookkeeping',
    subtitle: 'The double-entry system, chart of accounts, debits & credits, and how financial records are organized.',
    moduleObjective: 'Understand how every financial transaction flows through a double-entry system and sets up the P&L and Balance Sheet.',
    courseObjective: CC_BK_OBJ, crashId: 'cc-bookkeeping', crashTitle: 'Accounting & Bookkeeping', level: 'Basic',
    xp: 150, duration: 14, module: 1, certArea: 'Accounting & Bookkeeping',
    keyTerms: [
      { term: 'Double-Entry Bookkeeping', definition: 'Every transaction affects at least two accounts â€” one debit and one credit of equal amounts. Assets = Liabilities + Equity must always balance.' },
      { term: 'Chart of Accounts (COA)', definition: 'A numbered list of all accounts: Assets (1xxx), Liabilities (2xxx), Equity (3xxx), Revenue (4xxx), Expenses (5xxx).' },
      { term: 'Debit', definition: 'Left side of a ledger entry. Increases assets and expenses. Decreases liabilities, equity, and revenue.' },
      { term: 'Credit', definition: 'Right side of a ledger entry. Increases liabilities, equity, and revenue. Decreases assets and expenses.' },
      { term: 'General Ledger', definition: 'The master record of all financial transactions. Source of truth for all reports.' },
      { term: 'Journal Entry', definition: 'A recorded transaction: date, accounts debited and credited, amounts, and a brief memo.' },
      { term: 'Trial Balance', definition: 'A report listing all account balances. Total debits must equal total credits. First check before financial statements.' },
      { term: 'Accrual vs Cash Accounting', definition: 'Cash: record when money moves. Accrual: record when earned/incurred regardless of payment. Most businesses use accrual.' },
    ],
    content: `## Foundations of Bookkeeping

### The Accounting Equation

\`\`\`
Assets = Liabilities + Equity
\`\`\`

Every transaction keeps this balanced. Assets = what the business owns. Liabilities = what it owes. Equity = owner's stake.

---

### Double-Entry System

Every transaction touches at least two accounts â€” equal debits and credits.

| Transaction | Debit | Credit |
|-------------|-------|--------|
| Client pays $500 invoice | Cash +$500 | Accounts Receivable âˆ’$500 |
| Pay $200 internet bill | Internet Expense +$200 | Cash âˆ’$200 |
| Owner invests $10,000 | Cash +$10,000 | Owner's Equity +$10,000 |
| Buy $3,000 laptop on credit | Equipment +$3,000 | Accounts Payable +$3,000 |

**Memory trick:** DEAL â€” Debits increase: **D**rawings, **E**xpenses, **A**ssets, **L**osses. Credits increase: Liabilities, Revenue, Equity, Gains.

---

### Chart of Accounts Structure

\`\`\`
1000â€“1999  Assets         (Cash, AR, Equipment)
2000â€“2999  Liabilities    (AP, Credit Cards, Loans)
3000â€“3999  Equity         (Owner's Capital, Retained Earnings)
4000â€“4999  Revenue        (Service Revenue, Product Sales)
5000â€“5999  Expenses       (Rent, Utilities, Payroll, Software)
\`\`\`

In QuickBooks: set this up once under **Chart of Accounts**. Every transaction maps here.

---

### Cash vs Accrual Accounting

| Method | Record Revenue When | Best For |
|--------|---------------------|----------|
| **Cash** | Cash received | Freelancers, small sole proprietors |
| **Accrual** | Invoice sent / service delivered | Most businesses, required for GAAP |

Know which method your client uses before entering a single transaction.

---

### Journal Entry Format

\`\`\`
Date: Nov 1, 2026
  Dr. Office Supplies Expense    $150
    Cr. Cash                          $150
Memo: Pens, notebooks for office use
\`\`\`

In QuickBooks, recording expenses or invoices creates journal entries automatically behind the scenes.

---

### Trial Balance: First Accuracy Check

| Account | Debit | Credit |
|---------|-------|--------|
| Cash | $8,200 | |
| Accounts Receivable | $3,500 | |
| Accounts Payable | | $1,200 |
| Revenue | | $12,000 |
| Expenses | $1,500 | |
| **Total** | **$13,200** | **$13,200** âœ“ |

Unequal totals = a posting error. Find it before producing financial statements.

---

### Professional Standard: Confidentiality

- Never discuss client financials outside of work
- Use strong, unique passwords for every accounting system
- Never store client data on personal devices without encryption
- If you find irregularities, report to your supervisor â€” not to third parties`,
    quiz: [
      { q: 'A client pays a $1,000 invoice. Which accounts are affected?', options: ['Debit Cash, Credit Accounts Receivable', 'Debit Accounts Receivable, Credit Cash', 'Debit Revenue, Credit Cash', 'Debit Cash, Credit Revenue'], correct: 0, explanation: 'Cash increases (debit) and the outstanding receivable is cleared (credit). Revenue was already recorded when the invoice was created.' },
      { q: 'Under accrual accounting, when is revenue recognized?', options: ['When cash is received', 'When the invoice is sent / service is delivered', 'At the end of the fiscal year', 'When the client signs the contract'], correct: 1, explanation: 'Accrual accounting records revenue when earned â€” when the service is delivered â€” regardless of when payment arrives.' },
      { q: 'The accounting equation is:', options: ['Assets = Revenue âˆ’ Expenses', 'Assets = Liabilities + Equity', 'Cash = Profit âˆ’ Liabilities', 'Revenue = Assets + Equity'], correct: 1, explanation: 'Assets = Liabilities + Equity is the foundational equation. Every transaction keeps this balanced.' },
      { q: 'What does a trial balance prove?', options: ['The business is profitable', 'Total debits equal total credits', 'All accounts are reconciled', 'There are no fraudulent transactions'], correct: 1, explanation: 'A trial balance confirms mathematical balance â€” debits equal credits. It does not detect all errors but is the first accuracy check.' },
      { q: 'Which account type increases with a DEBIT?', options: ['Revenue', 'Liabilities', 'Equity', 'Expenses'], correct: 3, explanation: 'Expenses increase with debits (DEAL rule). Revenue, liabilities, and equity increase with credits.' },
    ],
  },
  {
    id: 'cc-bk-m02', track: 'crash', title: 'Accounts Payable (AP)',
    subtitle: 'Manage vendor bills, payment cycles, and ensure the business pays the right people the right amounts on time.',
    moduleObjective: 'Process a full AP cycle â€” receive bill, verify, post, schedule payment, reconcile â€” without errors.',
    courseObjective: CC_BK_OBJ, crashId: 'cc-bookkeeping', crashTitle: 'Accounting & Bookkeeping', level: 'Basic',
    xp: 150, duration: 12, module: 2, certArea: 'Accounting & Bookkeeping',
    keyTerms: [
      { term: 'Accounts Payable (AP)', definition: 'Amounts the business owes to vendors for goods/services received but not yet paid. A current liability on the Balance Sheet.' },
      { term: 'Purchase Order (PO)', definition: 'Document sent to a vendor before delivery. Specifies quantities, prices, terms. Used to verify bills against what was ordered.' },
      { term: '3-Way Match', definition: 'Comparing the PO, delivery receipt, and vendor invoice to ensure all three agree before approving payment.' },
      { term: 'Payment Terms', definition: 'Net 30 = pay within 30 days. 2/10 Net 30 = 2% discount if paid within 10 days, otherwise due in 30.' },
      { term: 'AP Aging Report', definition: 'Shows unpaid bills by age: Current, 1â€“30 days, 31â€“60 days, 61â€“90 days, 90+ days.' },
      { term: 'ACH Payment', definition: 'Electronic bank-to-bank transfer. Cheaper and faster than paper checks for recurring vendor payments.' },
      { term: 'Duplicate Payment Risk', definition: 'Paying the same invoice twice. Prevented by checking invoice numbers before processing.' },
    ],
    content: `## Accounts Payable (AP)

### The Full AP Cycle

\`\`\`
1. Receive Vendor Invoice
2. Verify: 3-Way Match (PO + Delivery Receipt + Invoice)
3. Post the Bill in QuickBooks
   Dr. Expense Account / Cr. Accounts Payable
4. Schedule Payment per Terms (Net 30, etc.)
5. Process Payment (ACH, check, credit card)
   Dr. Accounts Payable / Cr. Cash
6. Mark as Paid in QuickBooks
7. File Invoice with Payment Confirmation
\`\`\`

---

### 3-Way Match: Your Fraud Shield

| Document | What It Confirms |
|----------|-----------------|
| Purchase Order (PO) | Company authorized this purchase |
| Delivery Receipt | Goods/services were actually received |
| Vendor Invoice | Amount matches what was ordered and received |

If any of the three don't match â†’ **hold the payment** and flag for review.

---

### Payment Terms Decoded

| Term | Meaning |
|------|---------|
| Net 30 | Full payment due within 30 days of invoice date |
| 2/10 Net 30 | 2% discount if paid in 10 days; full amount due in 30 |
| Due on Receipt | Pay immediately |

**Smart timing:** Pay on day 28 of a Net 30 invoice. Preserve cash flow while staying current.

---

### AP Aging Report

Anything in 61-90+ columns is a risk. Escalate bills past 60 days immediately.

---

### Preventing Duplicate Payments

Before processing any payment:
1. Vendor name matches your records exactly
2. Invoice number has not been entered before (search QuickBooks first)
3. Amount matches the PO or contract
4. Date is not suspiciously old (>90 days = investigate)

---

### In QuickBooks: Entering and Paying a Bill

**Enter:** + New > Bill > Select Vendor > Enter date, due date, line items > Attach PDF > Save

**Pay:** + New > Pay Bills > Check the bill > Select payment account > Save`,
    quiz: [
      { q: 'What is the 3-way match in AP?', options: ['Matching date, amount, and vendor', 'Matching PO, delivery receipt, and vendor invoice', 'Matching journal entry, trial balance, and bank statement', 'Matching check number, memo, and payee'], correct: 1, explanation: 'The 3-way match: (1) PO â€” was it authorized? (2) Delivery receipt â€” was it received? (3) Invoice â€” does the amount match? All three must agree.' },
      { q: 'Net 30 payment terms mean:', options: ['Pay within 30 minutes', 'Pay 30 days before the invoice date', 'Pay within 30 days of the invoice date', 'Pay in 30 installments'], correct: 2, explanation: 'Net 30 means full payment is due within 30 calendar days from the invoice date.' },
      { q: 'An invoice is for $500 but the PO shows $450. What do you do?', options: ['Pay $500', 'Pay $450 and ignore it', 'Hold payment and contact the vendor', 'Split and pay $475'], correct: 2, explanation: 'Any discrepancy must be resolved before payment. Hold the invoice and contact the vendor or supervisor.' },
      { q: 'An AP Aging Report categorizes bills by:', options: ['Vendor alphabetically', 'Payment method', 'How long they have been outstanding', 'Dollar amount'], correct: 2, explanation: 'AP Aging shows bills by age: Current, 1â€“30, 31â€“60, 61â€“90, 90+ days. Bills past 60 days need immediate attention.' },
      { q: 'Before entering a new bill in QuickBooks, you should:', options: ['Call the vendor to confirm', 'Search the invoice number to prevent duplicates', 'Print and file it first', 'Create a new vendor account'], correct: 1, explanation: 'Always search the invoice number first. Duplicate invoice numbers = duplicate payments.' },
    ],
  },
  {
    id: 'cc-bk-m03', track: 'crash', title: 'Accounts Receivable (AR)',
    subtitle: 'Create invoices, track outstanding payments, follow up on overdue accounts, and keep cash flowing in.',
    moduleObjective: 'Manage the full AR cycle from invoice creation through collection and posting cash receipts.',
    courseObjective: CC_BK_OBJ, crashId: 'cc-bookkeeping', crashTitle: 'Accounting & Bookkeeping', level: 'Basic',
    xp: 150, duration: 12, module: 3, certArea: 'Accounting & Bookkeeping',
    keyTerms: [
      { term: 'Accounts Receivable (AR)', definition: 'Money owed to the business by customers for services delivered but not yet paid. A current asset on the Balance Sheet.' },
      { term: 'Invoice', definition: 'Document sent to a customer requesting payment. Must include: invoice number, date, due date, description, amount, payment instructions.' },
      { term: 'AR Aging Report', definition: 'Lists outstanding customer invoices by age: Current, 1â€“30, 31â€“60, 61â€“90, 90+ days overdue.' },
      { term: 'Bad Debt', definition: 'A receivable unlikely to be collected. Written off as an expense (Dr. Bad Debt Expense, Cr. Accounts Receivable).' },
      { term: 'Cash Receipt', definition: 'The record of payment received from a customer. Apply it to the outstanding invoice in QuickBooks.' },
      { term: 'Credit Memo', definition: 'Issued to reduce what a customer owes â€” for returns, overbilling, or adjustments.' },
      { term: 'Unapplied Payment', definition: 'A payment received but not matched to any invoice. Must be applied before closing the period.' },
    ],
    content: `## Accounts Receivable (AR)

### The Full AR Cycle

\`\`\`
1. Deliver Service / Product
2. Create and Send Invoice
   Dr. Accounts Receivable / Cr. Revenue
3. Monitor via AR Aging Report
4. Follow Up on Overdue Invoices
5. Receive Payment
   Dr. Cash / Cr. Accounts Receivable
6. Apply Payment to Invoice in QuickBooks
7. Deposit and Reconcile
\`\`\`

---

### Creating an Invoice in QuickBooks

1. **+ New > Invoice**
2. Select Customer
3. Set Invoice Date and Due Date
4. Add service line items with description and amount
5. Set Terms (Net 30, Due on Receipt, etc.)
6. **Save and Send**

---

### Follow-Up Escalation Ladder

| Days Overdue | Action |
|-------------|--------|
| 1â€“7 days | Friendly reminder email |
| 8â€“15 days | Phone call + email |
| 16â€“30 days | Firm written notice |
| 31â€“60 days | Escalate to management |
| 60+ days | Consider write-off or collections |

---

### Applying a Payment in QuickBooks

1. **+ New > Receive Payment**
2. Select the Customer
3. Select the Invoice to apply the payment to
4. Enter Payment Amount and Method
5. Save

Always apply payments to specific invoices. Unapplied cash creates mismatches that break reconciliation.

---

### Credit Memos and Write-Offs

**Credit Memo** (overbilled, return, discount):
+ New > Credit Memo > Customer + amount > Apply to invoice

**Bad Debt Write-Off** (90+ days, uncollectable):
Credit Memo posted to Bad Debt Expense account > Apply to the overdue invoice

Never delete old invoices â€” write them off properly to preserve the audit trail.`,
    quiz: [
      { q: 'When you create an invoice in QuickBooks, which accounts are affected?', options: ['Dr. Cash, Cr. Revenue', 'Dr. Accounts Receivable, Cr. Revenue', 'Dr. Revenue, Cr. Accounts Receivable', 'Dr. Cash, Cr. Accounts Receivable'], correct: 1, explanation: 'Creating an invoice increases AR (debit) and recognizes Revenue (credit). Cash is not touched until payment arrives.' },
      { q: 'A customer invoice is 45 days overdue. Appropriate next step?', options: ['Write it off immediately', 'Escalate â€” send a firm written notice', 'Delete and re-issue the invoice', 'Apply a credit memo'], correct: 1, explanation: 'At 31â€“60 days, send a firm written notice and consider escalating to management.' },
      { q: 'What is an unapplied payment?', options: ['A payment the customer refused', 'A payment received but not matched to any invoice', 'A payment by check that has not cleared', 'An overpayment of a vendor bill'], correct: 1, explanation: 'An unapplied payment sits as a credit on the customer account but is not linked to any invoice. Must be applied before closing the period.' },
      { q: 'How do you record a customer returning goods worth $200?', options: ['Delete the original invoice', 'Create a Credit Memo for $200 and apply it to the invoice', 'Issue a new invoice for âˆ’$200', 'Record a debit to Revenue'], correct: 1, explanation: 'A Credit Memo reduces what the customer owes. Never delete the original invoice â€” it breaks the audit trail.' },
      { q: 'Why run an AR Aging Report weekly?', options: ['It creates invoices automatically', 'It identifies overdue invoices to prioritize collections', 'It posts payments to the ledger', 'It reconciles the bank account'], correct: 1, explanation: 'The AR Aging Report shows which invoices are at risk of becoming bad debt. Review weekly to follow up before accounts become unrecoverable.' },
    ],
  },
  {
    id: 'cc-bk-m04', track: 'crash', title: 'Bank Reconciliation',
    subtitle: 'Match every transaction between your bank statement and QuickBooks â€” catch errors, fraud, and timing differences.',
    moduleObjective: 'Complete a full bank reconciliation from start to finish, resolve all discrepancies, and clear with a $0 difference.',
    courseObjective: CC_BK_OBJ, crashId: 'cc-bookkeeping', crashTitle: 'Accounting & Bookkeeping', level: 'Basic',
    xp: 175, duration: 14, module: 4, certArea: 'Accounting & Bookkeeping',
    keyTerms: [
      { term: 'Bank Reconciliation', definition: 'Matching and explaining any differences between the book balance (QuickBooks) and the bank statement balance as of the same date.' },
      { term: 'Outstanding Check', definition: 'A check written and recorded in the books but not yet cleared the bank.' },
      { term: 'Deposit in Transit', definition: 'A deposit recorded in QuickBooks but not yet appearing on the bank statement.' },
      { term: 'NSF Check', definition: 'Non-Sufficient Funds â€” a customer check that bounced. Must be reversed in QuickBooks.' },
      { term: 'Cleared Transaction', definition: 'A transaction that appears on both the bank statement and the books. Verified and matched.' },
      { term: 'Book Balance', definition: 'Cash balance per QuickBooks. May differ from bank due to timing and unrecorded items.' },
      { term: 'Bank Charges', definition: 'Fees charged by the bank: monthly maintenance, NSF fees. Must be added to books if not already recorded.' },
    ],
    content: `## Bank Reconciliation

### Why It Matters

Bank reconciliation is a critical internal control. It:
- Catches bank errors (rare, but they happen)
- Identifies unrecorded fees and charges
- Flags NSF (bounced) checks
- Detects unauthorized transactions and potential fraud
- Ensures cash balance is accurate before producing reports

**Frequency:** Monthly at minimum. Weekly for high-volume businesses.

---

### Step-by-Step Reconciliation

**Step 1** â€” Get bank statement + QuickBooks register for the same period

**Step 2** â€” Open QuickBooks: Accounting > Reconcile > Select account > Enter statement ending date + ending balance

**Step 3** â€” Check off cleared transactions â€” match every item on both documents

**Step 4** â€” Identify differences:
- Outstanding checks (in books, not on bank statement)
- Deposits in transit (in books, not on bank statement)
- Bank fees / NSF (on bank statement, not in books) â†’ post adjusting entries

**Step 5** â€” Post adjusting entries for bank-side items

**Step 6** â€” Confirm $0 difference â†’ Finish Now

---

### Common Reconciliation Errors

| Error | Fix |
|-------|-----|
| Transaction entered twice | Void one |
| Wrong amount ($1,050 vs $1,500) | Find and correct |
| Missing bank charge | Add journal entry |
| NSF not reversed | Reverse the payment |

---

### Fraud Red Flags â€” Stop and Escalate

- Checks made out to employees in odd amounts outside payroll
- Vendor payments to new accounts with generic names
- Multiple payments to the same vendor in one day
- Transactions without supporting documentation

These are fraud signals. Flag to your supervisor â€” do not investigate alone, do not delete.`,
    quiz: [
      { q: 'What is an "outstanding check" in a bank reconciliation?', options: ['A check that bounced', 'A check written but not yet cleared the bank', 'A check received from a customer', 'A check that was voided'], correct: 1, explanation: 'An outstanding check is recorded in QuickBooks but has not yet been processed by the bank.' },
      { q: 'A $35 bank maintenance fee appears on the bank statement but not in QuickBooks. What do you do?', options: ['Ignore it', 'Add it: Dr. Bank Charges Expense, Cr. Cash', 'Ask the bank to remove it', 'Debit the bank statement balance'], correct: 1, explanation: 'Any bank-side item not in the books must be recorded: Dr. Bank Charges Expense, Cr. Cash.' },
      { q: 'A bank reconciliation is complete when:', options: ['All checks have been printed', 'Adjusted book balance equals adjusted bank balance', 'All outstanding invoices are paid', 'The bank statement arrives'], correct: 1, explanation: 'Complete when both adjusted balances equal the same amount â€” the true cash balance.' },
      { q: 'An NSF check means:', options: ['A check made out to a new vendor', 'A customer check that bounced', 'A wire to an international account', 'A check that was never deposited'], correct: 1, explanation: 'NSF = Non-Sufficient Funds. The customer\'s check bounced. Reverse the deposit in QuickBooks and collect from the customer.' },
      { q: 'During reconciliation you find payments to an unknown individual in odd amounts. You should:', options: ['Continue and note it at the end', 'Approve the payments to avoid delays', 'Flag to your supervisor â€” fraud red flag', 'Delete the transactions'], correct: 2, explanation: 'Unusual payments without documentation are fraud red flags. Escalate to your supervisor immediately.' },
    ],
  },
  {
    id: 'cc-bk-m05', track: 'crash', title: 'Month-End Close',
    subtitle: 'Execute the full closing checklist â€” reconcile accounts, post accruals, review reports, and lock the period.',
    moduleObjective: 'Walk through a complete month-end close and produce accurate, report-ready financials.',
    courseObjective: CC_BK_OBJ, crashId: 'cc-bookkeeping', crashTitle: 'Accounting & Bookkeeping', level: 'Basic',
    xp: 175, duration: 12, module: 5, certArea: 'Accounting & Bookkeeping',
    keyTerms: [
      { term: 'Month-End Close', definition: 'The process of reviewing, reconciling, and finalizing all financial records for a calendar month before generating reports.' },
      { term: 'Accrual Entry', definition: 'A journal entry recording revenue earned or expense incurred in the current period, even if cash has not moved.' },
      { term: 'Prepaid Expense', definition: 'An expense paid in advance. Recorded as an asset, then recognized over the period it covers.' },
      { term: 'Depreciation', definition: 'Allocation of an asset\'s cost over its useful life. Monthly: Dr. Depreciation Expense, Cr. Accumulated Depreciation.' },
      { term: 'Closing the Period', definition: 'Locking a period in QuickBooks so no transactions can be added or edited without a password.' },
      { term: 'Cutoff Date', definition: 'The last day of the period. All transactions must be dated correctly for accurate financial statements.' },
      { term: 'Retained Earnings', definition: 'Cumulative net income not distributed as dividends. Net income transfers here at year-end.' },
    ],
    content: `## Month-End Close

### Month-End Close Checklist

\`\`\`
â–¡ 1. Confirm all period transactions are entered
â–¡ 2. Reconcile all bank and credit card accounts
â–¡ 3. Review AR aging â€” unapplied payments?
â–¡ 4. Review AP aging â€” unpaid bills?
â–¡ 5. Post accruals (revenue earned not invoiced; expenses incurred not billed)
â–¡ 6. Post prepaid expense amortization
â–¡ 7. Post depreciation on fixed assets
â–¡ 8. Reconcile payroll to payroll reports
â–¡ 9. Run Trial Balance â€” does it balance?
â–¡ 10. Review P&L for unusual items
â–¡ 11. Review Balance Sheet for reasonableness
â–¡ 12. Fix any discrepancies
â–¡ 13. Lock the period in QuickBooks
â–¡ 14. Save all supporting documents
â–¡ 15. Send reports to leadership
\`\`\`

---

### Accrual Entries

**Accrued Expense** â€” Payroll worked Oct 25â€“31, paid Nov 5:
\`\`\`
Oct 31: Dr. Salaries Expense $3,200 / Cr. Accrued Payroll $3,200
Nov 5:  Dr. Accrued Payroll $3,200 / Cr. Cash $3,200
\`\`\`

**Accrued Revenue** â€” Consulting delivered Oct, invoice sent Nov 1:
\`\`\`
Oct 31: Dr. Accounts Receivable $5,000 / Cr. Consulting Revenue $5,000
\`\`\`

---

### Prepaid Amortization

$12,000 annual insurance paid Jan 1 â†’ $1,000/month:
\`\`\`
Monthly: Dr. Insurance Expense $1,000 / Cr. Prepaid Insurance $1,000
\`\`\`

---

### Depreciation

$6,000 laptop over 3 years = $167/month:
\`\`\`
Monthly: Dr. Depreciation Expense $167 / Cr. Accumulated Depreciation $167
\`\`\`

---

### Locking the Period

Edit > Preferences > Accounting > Set Closing Date + password.

Any edits to closed periods require the password. Corrections go in the current period.`,
    quiz: [
      { q: 'What is the purpose of an accrual journal entry?', options: ['To correct duplicate payments', 'To record revenue/expenses in the period they belong, regardless of cash timing', 'To post depreciation', 'To apply customer payments'], correct: 1, explanation: 'Accruals match revenue and expenses to the period earned/incurred â€” the foundation of accrual accounting.' },
      { q: 'Company paid $6,000 annual insurance July 1. Insurance Expense in August?', options: ['$6,000', '$500', '$1,000', '$0'], correct: 1, explanation: '$6,000 Ã· 12 = $500/month. Only $500 is expensed in August.' },
      { q: 'When should the period be locked in QuickBooks?', options: ['Start of every month', 'After all close steps and reports are approved', 'Before entering transactions', 'Only at year-end'], correct: 1, explanation: 'Lock after the full close is complete and approved. This prevents accidental edits to finalized financials.' },
      { q: 'Rent Expense shows $0 in October, $3,000 in September. What do you do?', options: ['Assume October was rent-free', 'Close as-is', 'Investigate â€” rent may be miscoded or missing', 'Debit Rent Expense $3,000 without checking'], correct: 2, explanation: 'A sudden drop to $0 in a recurring expense is a red flag. Investigate before closing.' },
      { q: 'What does "cutoff date" mean?', options: ['Payroll deadline', 'The last day of the period â€” all transactions must be dated on or before this date', 'Date reports are sent', 'Bank statement date'], correct: 1, explanation: 'The cutoff date is the last day of the reporting period. Every transaction must carry the correct date.' },
    ],
  },
  {
    id: 'cc-bk-m06', track: 'crash', title: 'Reading Financial Statements',
    subtitle: 'Understand the P&L, Balance Sheet, and Cash Flow Statement â€” what they tell you and how to spot problems.',
    moduleObjective: 'Read and interpret a P&L and Balance Sheet, and identify red flags to flag to leadership.',
    courseObjective: CC_BK_OBJ, crashId: 'cc-bookkeeping', crashTitle: 'Accounting & Bookkeeping', level: 'Basic',
    xp: 150, duration: 12, module: 6, certArea: 'Accounting & Bookkeeping',
    keyTerms: [
      { term: 'Profit & Loss Statement (P&L)', definition: 'Shows revenue, expenses, and net income over a period. Answers: Is the business profitable?' },
      { term: 'Gross Profit', definition: 'Revenue minus Cost of Goods Sold (COGS). Measures profitability before operating expenses.' },
      { term: 'Net Income', definition: 'Revenue minus all expenses. Positive = profitable. Negative = net loss.' },
      { term: 'Balance Sheet', definition: 'Snapshot of the business\'s financial position at a specific date. Assets = Liabilities + Equity.' },
      { term: 'Current Assets', definition: 'Assets expected to be converted to cash within 12 months: cash, AR, inventory, prepaid.' },
      { term: 'Working Capital', definition: 'Current Assets minus Current Liabilities. Positive = can meet obligations. Negative = cash crisis risk.' },
      { term: 'Cash Flow Statement', definition: 'Shows actual cash inflows/outflows. A company can be profitable but cash-flow negative.' },
    ],
    content: `## Reading Financial Statements

### Three Core Statements

| Statement | Time Period | Answers |
|-----------|-------------|---------|
| **P&L** | Period (month/year) | Is the business making money? |
| **Balance Sheet** | Point in time | What does the business own and owe? |
| **Cash Flow** | Period | Is the business generating/spending cash? |

A profitable business (positive P&L) can still run out of cash.

---

### P&L Structure

\`\`\`
REVENUE                                $53,000
COST OF GOODS SOLD                    ($18,000)
GROSS PROFIT                           $35,000  (66% margin)
OPERATING EXPENSES                    ($22,100)
OPERATING INCOME                       $12,900
Interest Expense                          ($500)
NET INCOME BEFORE TAX                  $12,400
Income Tax (25%)                       ($3,100)
NET INCOME                              $9,300
\`\`\`

Watch: Gross margin trending down = pricing/cost problem. Operating expenses growing faster than revenue = efficiency problem.

---

### Balance Sheet Structure

\`\`\`
ASSETS
  Current: Cash $22k + AR $8.5k + Other $5.5k =   $36,000
  Non-Current: Net Equipment                         $11,500
TOTAL ASSETS                                        $47,500

LIABILITIES
  Current: AP $4.2k + Other $3.8k =                  $8,000
  Long-Term: Business Loan                           $12,000
TOTAL LIABILITIES                                   $20,000

EQUITY: Capital + Retained Earnings                 $27,500
TOTAL LIABILITIES + EQUITY                         $47,500 âœ“
\`\`\`

Working Capital: $36,000 âˆ’ $8,000 = $28,000 âœ“ (healthy)

---

### Red Flags to Report to Leadership

| What You See | What It Might Mean |
|-------------|-------------------|
| AR growing faster than revenue | Collections are failing |
| Cash dropping while P&L shows profit | Revenue not yet collected |
| AP growing without revenue growth | Bills being deferred |
| Negative working capital | Short-term cash crisis risk |
| Unusual new liability | Unknown loan or obligation |`,
    quiz: [
      { q: 'What is Gross Profit?', options: ['Revenue minus all expenses', 'Revenue minus COGS only', 'Net Income plus taxes', 'Total assets minus total liabilities'], correct: 1, explanation: 'Gross Profit = Revenue âˆ’ COGS. Measures profitability before operating expenses.' },
      { q: 'The Balance Sheet shows:', options: ['Revenue and expenses for the month', 'Assets, liabilities, and equity at a specific date', 'Cash received and paid', 'Cost of producing goods sold'], correct: 1, explanation: 'The Balance Sheet is a snapshot at a specific date: what the business owns, owes, and the owner\'s stake.' },
      { q: 'Business shows $50k net income but cash dropped by $20k. Why?', options: ['The P&L is wrong', 'Revenue earned but not collected (AR increased)', 'Taxes underpaid', 'Depreciation too high'], correct: 1, explanation: 'Profit and cash are not the same. Revenue earned but uncollected (AR increase) shows profit on paper but not cash in hand.' },
      { q: 'Working Capital is:', options: ['Total Assets âˆ’ Total Liabilities', 'Current Assets âˆ’ Current Liabilities', 'Revenue âˆ’ Expenses', 'Cash + AR âˆ’ AP'], correct: 1, explanation: 'Working Capital = Current Assets âˆ’ Current Liabilities. Positive = business can cover short-term obligations.' },
      { q: 'AR grew $30k while revenue grew $5k. What do you flag?', options: ['Nothing â€” AR always grows faster', 'Collections may be failing', 'Bank statement needs reconciling', 'Inventory should be checked'], correct: 1, explanation: 'AR growing much faster than revenue means clients are not paying. This is a cash flow risk for leadership.' },
    ],
  },
  {
    id: 'cc-bk-m07', track: 'crash', title: 'QuickBooks Online â€” Day 1 Essentials',
    subtitle: 'Master the most-used QuickBooks workflows required from Day 1 of any remote bookkeeping role.',
    moduleObjective: 'Navigate QuickBooks confidently, process daily transactions, run reports, and reconcile accounts.',
    courseObjective: CC_BK_OBJ, crashId: 'cc-bookkeeping', crashTitle: 'Accounting & Bookkeeping', level: 'Basic',
    xp: 175, duration: 15, module: 7, certArea: 'Accounting & Bookkeeping',
    keyTerms: [
      { term: 'QuickBooks Online (QBO)', definition: 'The cloud-based industry standard for small/mid-size business bookkeeping. Accessible from any device.' },
      { term: 'Bank Feed', definition: 'Automatic connection to your bank that imports transactions daily. You categorize and match them.' },
      { term: 'Categorization', definition: 'Assigning imported bank transactions to the correct expense/income account. Uncategorized transactions break reports.' },
      { term: 'Rules (QuickBooks)', definition: 'Automation that auto-categorizes recurring transactions based on payee name, amount, or bank account.' },
      { term: 'Audit Log', definition: 'QuickBooks\' record of every action: who made it, what changed, and when. Your compliance trail.' },
      { term: 'Undeposited Funds', definition: 'A holding account for payments received but not yet deposited to the bank. Clear it weekly.' },
      { term: 'Classes', definition: 'Segment transactions by department, project, or location for department-level P&L reporting.' },
    ],
    content: `## QuickBooks Online â€” Day 1 Essentials

### The 10 Core QBO Workflows

| # | Task | Path |
|---|------|------|
| 1 | Enter a Bill | + New > Bill > Vendor > details > Save |
| 2 | Pay a Bill | + New > Pay Bills > check bill > bank > Save |
| 3 | Create Invoice | + New > Invoice > Customer > items > Save & Send |
| 4 | Receive Payment | + New > Receive Payment > Customer > invoice > Save |
| 5 | Record Expense | + New > Expense > payee + category > Save |
| 6 | Transfer Funds | + New > Transfer > From > To > Amount > Save |
| 7 | Journal Entry | + New > Journal Entry > Dr/Cr lines > Save |
| 8 | Reconcile | Accounting > Reconcile > account > statement info |
| 9 | Run P&L | Reports > Profit and Loss > date range > Run |
| 10 | Run Balance Sheet | Reports > Balance Sheet > date > Run |

---

### Bank Feed: Your Daily Workflow

1. Banking > Banking > **Update**
2. Review "For Review" tab â€” transactions imported from bank
3. For each transaction:
   - **Match** â€” to an existing invoice or bill
   - **Categorize** â€” assign the correct account
   - **Add** â€” confirm and move to register

**Never click "Add" without categorizing.** Uncategorized expenses go to "Uncategorized Expense" â€” a junk account that breaks all reports.

---

### Setting Up Rules (Save Hours)

For recurring transactions (Netflix, rent, utilities):
1. Banking > Rules > New Rule
2. Condition: "Payee contains [name]"
3. Action: "Categorize to [Account]"
4. Save

---

### Essential Reports

| Report | Path | Used For |
|--------|------|----------|
| Profit & Loss | Reports > Business Overview | Monthly summary |
| Balance Sheet | Reports > Business Overview | Financial position |
| AR Aging | Reports > Who Owes You | Collections |
| AP Aging | Reports > What You Owe | Payment priority |
| Trial Balance | Reports > For My Accountant | Period accuracy |
| Audit Log | Gear icon > Audit Log | Compliance trail |

---

### Fixing Errors the Right Way

**Never delete a transaction.** It removes the audit trail.

Instead:
- **Wrong account?** â†’ Edit the transaction, correct the account, save
- **Invoice created by mistake?** â†’ Void it (not delete)
- **Payment applied to wrong invoice?** â†’ Unapply, re-apply correctly
- **Duplicate entry?** â†’ Void one, add memo explaining why`,
    quiz: [
      { q: 'In QuickBooks, what does the Bank Feed "For Review" tab contain?', options: ['Transactions already categorized', 'Unpaid invoices', 'Imported transactions needing categorization or matching', 'Reports needing approval'], correct: 2, explanation: '"For Review" contains bank-imported transactions not yet categorized or matched to existing records â€” your daily queue.' },
      { q: 'A $120 recurring Netflix charge appears in the bank feed. Best practice?', options: ['Add without categorizing', 'Create a rule so it auto-categorizes every month', 'Delete it from the feed', 'Call Netflix to confirm'], correct: 1, explanation: 'Set up a Rule for recurring transactions. Saves time and ensures consistent categorization every month.' },
      { q: 'Where do you reconcile a bank account in QuickBooks?', options: ['Reports > For My Accountant', 'Accounting > Reconcile', 'Banking > Bank Feed', '+ New > Bank Reconciliation'], correct: 1, explanation: 'Accounting > Reconcile: select account, enter statement date and ending balance, then match transactions.' },
      { q: 'A bookkeeper posts an expense to the wrong account. Correct action?', options: ['Delete and re-enter', 'Edit the transaction to correct the account, save â€” the audit log captures the change', 'Ignore â€” it will average out', 'Contact the bank'], correct: 1, explanation: 'Edit the transaction directly to correct the account. The audit log records the change. Never delete.' },
      { q: 'What is the Audit Log in QuickBooks?', options: ['A list of company profit', 'A record of every action: who, what, and when â€” the compliance trail', 'The bank feed import history', 'The payroll setup rules'], correct: 1, explanation: 'The Audit Log records every action in QuickBooks. It is your legal protection and compliance trail for any discrepancy.' },
    ],
  },
  {
    id: 'cc-bk-m08', track: 'crash', title: 'AI Tools for Bookkeepers',
    subtitle: 'Use AI to work faster, catch errors, draft communications, and scale your bookkeeping without scaling your hours.',
    moduleObjective: 'Integrate AI tools into your daily bookkeeping workflow to reduce low-value tasks and position yourself as a high-value remote contractor.',
    courseObjective: CC_BK_OBJ, crashId: 'cc-bookkeeping', crashTitle: 'Accounting & Bookkeeping', level: 'Masters',
    xp: 200, duration: 12, module: 8, certArea: 'Accounting & Bookkeeping',
    keyTerms: [
      { term: 'Document OCR', definition: 'AI reads invoices and receipts and extracts structured data. Tools: QuickBooks receipt capture, Dext, Hubdoc.' },
      { term: 'Dext / Hubdoc', definition: 'Receipt capture tools. Clients photo receipts; OCR extracts data and pushes to QBO for review.' },
      { term: 'Prompt Engineering (Finance)', definition: 'Writing precise instructions to an AI (Claude, GPT-4) to get useful outputs: categorization, summaries, email drafts.' },
      { term: 'AI Categorization Rules', definition: 'ML rules in QBO that improve over time as you approve and correct categorizations.' },
      { term: 'Human-in-the-Loop', definition: 'AI gets the work to 80% done; you verify and approve. Payments and judgment calls are always human.' },
      { term: 'Automation Risk', definition: 'Blindly trusting AI outputs without verification. AI can be wrong. Your review is the final control.' },
    ],
    content: `## AI Tools for Bookkeepers

### Your AI Bookkeeping Stack

\`\`\`
Receipts â†’ [Dext/Hubdoc] â†’ QuickBooks (auto-entry)
Bank Feed â†’ [QBO AI Categorization] â†’ Your Review
Reports â†’ [Claude/ChatGPT] â†’ Plain-English Summaries
Client Emails â†’ [Claude] â†’ Professional Drafts
Month-End â†’ [Claude] â†’ Variance Analysis + Checklist
\`\`\`

---

### Tool 1: QuickBooks Built-In AI

- **Auto-categorization** â€” learns from your corrections
- **Bank Rule suggestions** â€” suggests rules based on patterns
- **Receipt scanning** â€” photo â†’ extracted transaction

Improve it: Correct every mis-categorization immediately. The ML learns from your approvals and corrections.

---

### Tool 2: Dext / Hubdoc

1. Client photos a receipt on their phone
2. OCR extracts: vendor, date, amount, suggested category
3. Pushes to QuickBooks as a draft transaction
4. You review and approve
5. Receipt auto-attached to the transaction

---

### Tool 3: Claude / ChatGPT Prompts for Bookkeeping

**Explain an unknown transaction:**
> "This bank line says 'PAYCHEX LIAB PY 10241526 WEB'. What is this in QuickBooks context, and what account should I post it to?"

**Draft overdue AR email:**
> "Draft a professional email to a client whose $1,800 invoice is 22 days overdue. Tone: firm but friendly. We want payment by Friday."

**Summarize a P&L for a non-financial client:**
> "Summarize this P&L in plain English for a business owner without a finance background. Highlight the three most important things." [paste P&L]

**Variance analysis:**
> "Here are 12 months of P&L data. Flag every category that changed >20% vs the prior month: category, month, prior value, new value, % change." [paste data]

---

### The Human-in-the-Loop Rule

| Task | AI Can Handle | You Must Verify |
|------|--------------|-----------------|
| Routine bank transaction categorization | Auto-categorize | Spot-check 10% |
| Flagging duplicate invoices | Pattern match | Confirm before void |
| Drafting client emails | First draft | Edit and send |
| Accounting judgment calls | Never | Always you |
| Approving payments | Never | Always human |

---

### Position Yourself as AI-Savvy

On your application:
> "I use QuickBooks AI categorization, Dext for automated receipt capture, and Claude for financial summaries and client communications â€” allowing me to deliver accurate, timely books while managing a larger client load than traditional methods allow."

---

### 30-Day AI Integration Plan

| Week | Action |
|------|--------|
| 1 | Set up Dext free trial, connect to QBO; enable all QBO bank rules |
| 2 | Use Claude to draft all client emails; summarize one P&L per client |
| 3 | Export monthly report to Sheets, run AI variance analysis |
| 4 | Build a prompt library: 10 prompts you use weekly |`,
    quiz: [
      { q: 'What does Dext/Hubdoc do in a bookkeeping workflow?', options: ['Pays vendor bills automatically', 'Captures receipts and pushes extracted data to QuickBooks', 'Reconciles bank accounts', 'Files tax returns'], correct: 1, explanation: 'Dext and Hubdoc capture receipts, extract data via OCR, and push to QuickBooks as draft transactions â€” eliminating manual receipt entry.' },
      { q: 'Can you approve a payment based solely on AI suggestion?', options: ['Yes â€” QBO is fully trusted', 'No â€” all payment approvals require human review', 'Yes if under $500', 'Only for known vendors'], correct: 1, explanation: 'Payment approval is always a human decision. AI can suggest and flag, but no money leaves the business without human authorization.' },
      { q: 'You paste a P&L into Claude and get a summary. Before sending to a client you should:', options: ['Send immediately â€” Claude is accurate', 'Verify numbers match the actual QBO report', 'Check Claude used the correct font', 'None of the above'], correct: 1, explanation: 'Always verify AI summaries against the source data. AI can misread figures. You own the output.' },
      { q: 'Which task is appropriate to fully delegate to AI without human review?', options: ['Categorizing all bank transactions', 'Approving vendor payments', 'Generating a first-draft client email', 'None â€” AI always requires human review'], correct: 3, explanation: 'Even "low risk" tasks like email drafts need human review. AI drafts are starting points, not finished deliverables.' },
      { q: 'How does QuickBooks improve AI categorization over time?', options: ['Downloads industry benchmarks', 'Learns from your corrections and approvals', 'Connects to the IRS database', 'Analyzes other users\' data'], correct: 1, explanation: 'QBO\'s categorization model learns from your actions â€” approvals reinforce correct patterns, corrections teach the system.' },
    ],
  },
]