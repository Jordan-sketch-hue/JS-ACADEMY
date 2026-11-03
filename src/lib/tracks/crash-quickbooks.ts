import type { Course } from '../courses'

const CC_QB_OBJ = 'Become proficient in QuickBooks Online from setup through advanced reporting â€” master every workflow a remote bookkeeping VA needs to be productive on Day 1 with any client.'

export const crashQuickbooksCourses: Course[] = [
  {
    id: 'cc-qb-m01', track: 'crash', title: 'QuickBooks Online Setup & Navigation',
    subtitle: 'Set up a company file from scratch, customize settings, and navigate QBO like a pro.',
    moduleObjective: 'Configure a new QBO company file with correct settings, chart of accounts, and user permissions.',
    courseObjective: CC_QB_OBJ, crashId: 'cc-quickbooks', crashTitle: 'QuickBooks Online', level: 'Basic',
    xp: 150, duration: 14, module: 1, certArea: 'QuickBooks Online',
    keyTerms: [
      { term: 'Company File', definition: 'The QBO data set for one business entity â€” all transactions, settings, and reports live here.' },
      { term: 'Chart of Accounts (COA)', definition: 'Master list of all account categories. Must be customized to the client\'s industry before entering transactions.' },
      { term: 'Fiscal Year', definition: 'The 12-month accounting period. QBO uses this for year-to-date comparisons and reports.' },
      { term: 'User Roles', definition: 'QBO supports multiple user types: Admin (full access), Standard (limited), Reports Only, Time Tracking.' },
      { term: 'Dashboard', definition: 'QBO\'s home screen: profit/loss snapshot, invoices, expenses, bank balance, to-do items.' },
      { term: 'Gear Icon', definition: 'Settings hub â€” account settings, chart of accounts, users, audit log, and company preferences.' },
      { term: 'Accountant Access', definition: 'Special login that lets you work without disturbing the client\'s view or workflow.' },
    ],
    content: `## QuickBooks Online Setup & Navigation

### First 15 Minutes in a New Client File

\`\`\`
1. Gear > Account and Settings > confirm company name, fiscal year, accounting method
2. Gear > Chart of Accounts > review and customize
3. Gear > Users > confirm your access level
4. Gear > Audit Log > know where it is
5. Dashboard > note current bank balance and outstanding invoices/bills
\`\`\`

---

### Chart of Accounts â€” What to Fix First

Default QBO COAs are generic. For every new client:

| Action | Why |
|--------|-----|
| Rename generic accounts (e.g. "Other Income") | Accurate reports |
| Deactivate unused accounts | Cleaner dropdown lists |
| Add industry-specific accounts | Accurate categorization |
| Set correct opening balances | Historical accuracy |

To edit: Gear > Chart of Accounts > find account > arrow dropdown > Edit

---

### Critical Settings to Verify

**Account and Settings > Advanced:**
- Accounting method: Cash or Accrual (must match client's tax method)
- Fiscal year start month
- Close the books: set after each period is finalized

**Account and Settings > Sales:**
- Default payment terms
- Invoice template and numbering

**Account and Settings > Expenses:**
- Track expenses and items by customer (for job costing)
- Default bill payment terms

---

### Navigation Shortcuts

| Task | Path |
|------|------|
| Create anything | + New (top left) |
| Search transactions | Magnifying glass (top bar) |
| Reports | Left sidebar > Reports |
| Audit trail | Gear > Audit Log |
| Bank feed | Left sidebar > Banking |
| Settings | Gear icon |

---

### Accountant vs. Client View

When you have Accountant access:
- You see the **Accountant** toolbar at the top
- The client cannot see you working in real time
- You can close books, fix beginning balances, and run reclassify transactions
- Use **Client View** to see exactly what the client sees`,
    quiz: [
      { q: 'Where do you verify the accounting method (cash vs. accrual) in QBO?', options: ['Banking > Settings', 'Gear > Account and Settings > Advanced', 'Reports > Company Overview', '+ New > Journal Entry'], correct: 1, explanation: 'Gear > Account and Settings > Advanced. This must match the client\'s tax filing method before entering any transactions.' },
      { q: 'A client\'s industry has unique expenses not in the default COA. What do you do?', options: ['Use "Other Expenses" for everything', 'Add industry-specific accounts via Gear > Chart of Accounts', 'Contact QuickBooks support', 'Use journal entries only'], correct: 1, explanation: 'Customize the COA to match the client\'s business. Accurate account names = accurate reports.' },
      { q: 'What does the Audit Log show?', options: ['Profit and loss for the year', 'Every action: who did it, what changed, and when', 'Outstanding invoices', 'Bank reconciliation history'], correct: 1, explanation: 'The Audit Log (Gear > Audit Log) records every action â€” your compliance trail for every change made to the file.' },
      { q: 'You are set up as a QBO user with "Reports Only" access. You can:', options: ['Enter bills and pay them', 'View reports but not create or edit transactions', 'Delete transactions', 'Change company settings'], correct: 1, explanation: '"Reports Only" access gives read-only visibility into reports. No transaction entry or settings changes.' },
      { q: 'Before accepting a new QBO client file, you should check:', options: ['Their social media', 'Accounting method, fiscal year, COA accuracy, and closing date settings', 'Their industry ranking', 'Number of employees only'], correct: 1, explanation: 'These four settings determine how every transaction is recorded and reported. Wrong settings = wrong financials.' },
    ],
  },
  {
    id: 'cc-qb-m02', track: 'crash', title: 'Bank Feeds & Transaction Management',
    subtitle: 'Connect bank accounts, manage the feed, categorize transactions, and build automation rules.',
    moduleObjective: 'Connect a bank account to QBO, process all imported transactions, and set up rules for recurring items.',
    courseObjective: CC_QB_OBJ, crashId: 'cc-quickbooks', crashTitle: 'QuickBooks Online', level: 'Basic',
    xp: 150, duration: 12, module: 2, certArea: 'QuickBooks Online',
    keyTerms: [
      { term: 'Bank Feed', definition: 'Live connection between QBO and the bank. Imports transactions automatically â€” usually within 24 hours.' },
      { term: 'For Review', definition: 'Tab in Banking showing imported transactions not yet categorized or matched. Your daily work queue.' },
      { term: 'Match', definition: 'Linking an imported transaction to an existing QBO record (invoice, bill, expense). Best option when available.' },
      { term: 'Categorize', definition: 'Assigning an imported transaction to the correct income or expense account when no match exists.' },
      { term: 'Bank Rules', definition: 'Automated instructions that auto-categorize or auto-match transactions based on payee name, amount, or description.' },
      { term: 'Excluded Transactions', definition: 'Transactions removed from the bank feed â€” personal transactions, transfers between linked accounts.' },
      { term: 'Reviewed Tab', definition: 'Transactions that have been matched or categorized and moved into the QBO register.' },
    ],
    content: `## Bank Feeds & Transaction Management

### Connecting a Bank Account

1. Left sidebar > Banking > Add Account
2. Search for the bank > enter online banking credentials
3. Select accounts to connect (checking, savings, credit cards)
4. Set the date to pull transactions from
5. Wait for import (can take a few minutes)

Once connected: updates automatically daily. Manual update: Banking > Update button.

---

### Processing the For Review Queue (Daily Workflow)

For each transaction in **For Review**:

| Scenario | Action |
|----------|--------|
| Matches an existing invoice/bill | Click **Match** |
| Is a known recurring expense | **Categorize** to correct account |
| Is a transfer between accounts | **Transfer** or Exclude |
| Is a personal expense (sole proprietor) | Categorize to Owner's Draw |
| Is unknown | Research, then categorize â€” never leave uncategorized |

**Clear the For Review queue to zero every business day.**

---

### Setting Up Bank Rules

Rules save hours on recurring transactions:

1. Banking > Rules > New Rule
2. Set conditions:
   - "Payee/description contains" [text]
   - "Transaction type is" Expense/Deposit
   - "Amount is" [specific amount]
3. Set action:
   - Assign to account
   - Assign to payee
   - Auto-add (review-free)
4. Save and Apply to Existing

**Rule naming convention:** Use clear names like "Chase CC â€” Monthly Fee â†’ Bank Charges"

---

### Common Categorization Mistakes

| Transaction | Wrong Category | Correct Category |
|-------------|---------------|-----------------|
| Owner pays personal bill from business account | Advertising | Owner's Draw / Distributions |
| Loan repayment | Interest Expense | Split: Principal to Loan Liability, Interest to Interest Expense |
| Security deposit paid | Rent Expense | Prepaid Deposits (Asset) |
| Equipment purchase | Office Supplies | Fixed Assets / Equipment |

---

### Excluding Transactions

Use Exclude for:
- Duplicate imports
- Personal transactions (already recorded elsewhere)
- Transfers between two connected accounts (use Transfer instead)

Banking > For Review > check the transaction > Exclude

Excluded transactions move to the Excluded tab and do not affect reports.`,
    quiz: [
      { q: 'A transaction in the For Review tab matches an existing invoice. Best action?', options: ['Categorize it to Revenue', 'Match it to the invoice', 'Add it as a new transaction', 'Exclude it'], correct: 1, explanation: 'Match links the bank import to the existing QBO record. This confirms the invoice was paid without creating a duplicate entry.' },
      { q: 'A $200 monthly Zoom charge appears. Best practice?', options: ['Categorize manually every month', 'Set up a Bank Rule to auto-categorize it', 'Leave in For Review', 'Exclude it'], correct: 1, explanation: 'Bank Rules auto-categorize recurring transactions. Set it once, save time every month.' },
      { q: 'An owner pays their personal electric bill from the business checking account. How do you categorize it?', options: ['Utilities Expense', 'Owner\'s Draw / Distributions', 'Miscellaneous Expense', 'Bank Charges'], correct: 1, explanation: 'Personal expenses paid from business accounts are Owner\'s Draws, not business expenses. Misclassifying this overstates business expenses.' },
      { q: 'Why should the For Review queue be cleared daily?', options: ['QBO charges fees for unreviewed transactions', 'Unreviewed transactions are not in the books, making reports inaccurate', 'The bank disconnects if not reviewed', 'It automatically deletes after 7 days'], correct: 1, explanation: 'Transactions in "For Review" are not in the books yet. Daily clearing keeps reports current and accurate.' },
      { q: 'A loan payment of $1,500 includes $1,200 principal and $300 interest. How do you record it?', options: ['All to Interest Expense', 'All to Loan Payable', 'Split: $1,200 to Loan Payable liability, $300 to Interest Expense', 'All to Bank Charges'], correct: 2, explanation: 'Loan payments must be split: the principal reduces the liability (loan balance), while interest is an expense. Recording it all to one account is wrong.' },
    ],
  },
  {
    id: 'cc-qb-m03', track: 'crash', title: 'Invoices, Payments & AR in QBO',
    subtitle: 'Create invoices, receive payments, issue credit memos, and manage the full receivables cycle in QuickBooks.',
    moduleObjective: 'Process the full AR cycle in QBO â€” invoice creation through payment application â€” with zero unapplied amounts.',
    courseObjective: CC_QB_OBJ, crashId: 'cc-quickbooks', crashTitle: 'QuickBooks Online', level: 'Basic',
    xp: 150, duration: 12, module: 3, certArea: 'QuickBooks Online',
    keyTerms: [
      { term: 'Invoice', definition: 'QBO document sent to a customer for goods/services delivered. Creates Dr. AR / Cr. Revenue.' },
      { term: 'Receive Payment', definition: 'QBO workflow that applies a customer payment to one or more open invoices. Clears AR.' },
      { term: 'Undeposited Funds', definition: 'A temporary holding account for payments not yet deposited to the bank. Clear it when you make the deposit.' },
      { term: 'Credit Memo', definition: 'Reduces the amount a customer owes. Used for returns, overbilling, or adjustments.' },
      { term: 'Refund Receipt', definition: 'Issues money back to the customer â€” used when they paid and now deserve a refund.' },
      { term: 'Invoice Reminder', definition: 'Automated follow-up emails QBO can send for overdue invoices.' },
      { term: 'Customer Balance Report', definition: 'Shows total outstanding balance per customer. Find it under Reports > Who Owes You.' },
    ],
    content: `## Invoices, Payments & AR in QBO

### Creating a Professional Invoice

\`\`\`
+ New > Invoice
  > Customer (select or create)
  > Invoice Date and Due Date
  > Payment Terms (Net 30, Due on Receipt, etc.)
  > Line Items: Product/Service, Description, Qty, Rate
  > Attachments (optional â€” contracts, SOW)
  > Save and Send
\`\`\`

**Invoice best practices:**
- Use consistent invoice numbering (QBO auto-increments)
- Set default terms in Account Settings so every invoice inherits them
- Add clear payment instructions in the message field
- Attach the delivery confirmation or project summary

---

### Receiving a Payment

\`\`\`
+ New > Receive Payment
  > Customer
  > Payment Date
  > Amount Received
  > Uncheck "Undeposited Funds" if depositing directly to bank
  > Select the Invoice(s) to apply to
  > Save
\`\`\`

**Never apply to the wrong invoice.** If a customer says "this is for Invoice #112," apply it there â€” not to the oldest open invoice.

---

### Undeposited Funds â€” Clear It Weekly

When you record a Receive Payment before making the bank deposit, QBO parks it in **Undeposited Funds**. When you deposit:

\`\`\`
+ New > Bank Deposit
  > Select account (checking, savings)
  > Check all payments to include in this deposit
  > Match the deposit total to your actual bank deposit slip
  > Save
\`\`\`

Undeposited Funds should always equal $0 after deposits are posted.

---

### Credit Memos

When a customer was overbilled or returns goods:
\`\`\`
+ New > Credit Memo
  > Customer
  > Amount and reason
  > Save
  > Apply to open invoice OR refund
\`\`\`

QBO will prompt to apply it to an open balance or issue a refund check.

---

### AR Aging Report

Reports > Who Owes You > Accounts Receivable Aging Summary

Shows outstanding balances by age. Run weekly. Filter by customer for collection calls.

Set up **Invoice Reminders** (Account Settings > Sales > Reminders) to auto-email clients before and after due dates.`,
    quiz: [
      { q: 'After recording a customer payment, what is the next step if you selected "Undeposited Funds"?', options: ['Run AR Aging', 'Post a Bank Deposit to move it from Undeposited Funds to the bank account', 'Reconcile the account', 'Send the customer a receipt'], correct: 1, explanation: 'Payments in Undeposited Funds are not in the bank yet. Post a Bank Deposit to move them and match your actual bank deposit.' },
      { q: 'A customer was charged $500 but the correct amount was $400. You should:', options: ['Delete the invoice', 'Create a Credit Memo for $100', 'Re-invoice for $400', 'Apply the $100 to a future invoice without documentation'], correct: 1, explanation: 'A Credit Memo for $100 reduces the outstanding balance and preserves the audit trail. Never delete the original invoice.' },
      { q: 'What does "Undeposited Funds" represent in QBO?', options: ['Cash the business has not earned yet', 'Payments received but not yet deposited to the bank account', 'Outstanding invoices', 'Bank fees not yet recorded'], correct: 1, explanation: 'Undeposited Funds is a holding account for payments recorded in QBO but not yet matched to an actual bank deposit.' },
      { q: 'Where do you find the list of customers with outstanding balances?', options: ['Dashboard > Profit & Loss', 'Reports > Who Owes You > AR Aging Summary', 'Banking > For Review', 'Gear > Chart of Accounts'], correct: 1, explanation: 'Reports > Who Owes You > Accounts Receivable Aging Summary shows all outstanding balances by customer and age.' },
      { q: 'A customer sends a payment and says it is for Invoice #117. You should:', options: ['Apply to the oldest open invoice', 'Apply specifically to Invoice #117', 'Apply to all open invoices equally', 'Hold payment until confirmed'], correct: 1, explanation: 'Always apply payments to the invoice the customer specified. Applying to the wrong invoice causes confusion and disputes.' },
    ],
  },
  {
    id: 'cc-qb-m04', track: 'crash', title: 'Bills, Expenses & AP in QBO',
    subtitle: 'Enter bills, record expenses, pay vendors, and keep the AP aging clean in QuickBooks.',
    moduleObjective: 'Process the full AP cycle in QBO â€” bill entry through payment â€” and prevent duplicate payments.',
    courseObjective: CC_QB_OBJ, crashId: 'cc-quickbooks', crashTitle: 'QuickBooks Online', level: 'Basic',
    xp: 150, duration: 12, module: 4, certArea: 'QuickBooks Online',
    keyTerms: [
      { term: 'Bill', definition: 'A vendor invoice you owe but haven\'t paid yet. Records Dr. Expense / Cr. Accounts Payable. Pay later.' },
      { term: 'Expense', definition: 'A payment made immediately (credit card, debit, cash). Records Dr. Expense / Cr. Cash/Card. No AP created.' },
      { term: 'Vendor Credit', definition: 'A credit the vendor issued â€” refund, return, or overbilling. Applied to reduce what you owe.' },
      { term: 'Pay Bills', definition: 'QBO workflow to pay outstanding bills â€” clears AP and records the payment.' },
      { term: 'Check', definition: 'QBO\'s record of a check written. Used for payees you\'re not tracking as vendors with bills.' },
      { term: 'Memorized Transaction', definition: 'A recurring transaction QBO can auto-create on a schedule â€” recurring bills, rent, subscriptions.' },
      { term: 'AP Aging Report', definition: 'Reports > What You Owe > AP Aging Summary. Shows all outstanding bills by age.' },
    ],
    content: `## Bills, Expenses & AP in QBO

### Bill vs. Expense â€” Critical Distinction

| Situation | Use |
|-----------|-----|
| Vendor invoice received, pay later | **Bill** |
| Paid immediately (card, cash, bank) | **Expense** |
| Credit card statement item | **Expense** (or import via bank feed) |
| Employee reimbursement | **Expense** |

Using a Bill when it's an Expense (or vice versa) creates phantom AP balances.

---

### Entering a Bill

\`\`\`
+ New > Bill
  > Vendor (select or create)
  > Bill Date and Due Date
  > Category or Item details
  > Amount
  > Attach vendor invoice PDF
  > Save
\`\`\`

Search the vendor's existing bills first â€” **never enter a duplicate invoice number.**

---

### Paying Bills

\`\`\`
+ New > Pay Bills
  > Check the bill(s) to pay
  > Payment Date and Method
  > Bank Account to pay from
  > Save and Print (for checks) or Save (for ACH)
\`\`\`

**Best practice:** Pay bills in batches â€” weekly on the same day. Consistent cash flow management.

---

### Recording Expenses

\`\`\`
+ New > Expense
  > Payee (vendor or individual)
  > Payment Account (bank, credit card)
  > Payment Date
  > Category: select the expense account
  > Amount
  > Attach receipt
  > Save
\`\`\`

---

### Vendor Credits

When a vendor issues a credit (return, refund, overbilling):
\`\`\`
+ New > Vendor Credit
  > Vendor, Amount, Reason
  > Save
\`\`\`

Apply it when paying bills: Pay Bills > the credit will show next to the vendor's open bills.

---

### AP Aging Report

Reports > What You Owe > Accounts Payable Aging Summary

Bills 31â€“60 days: escalate. Bills 61+ days: urgent. Never let bills hit 90+ without documentation.`,
    quiz: [
      { q: 'You paid $250 for office supplies with a debit card immediately. Use:', options: ['Bill', 'Expense', 'Check', 'Vendor Credit'], correct: 1, explanation: 'An Expense records an immediate payment. A Bill is for pay-later vendor invoices. Using a Bill would create a false AP balance.' },
      { q: 'Before entering a vendor bill, what should you always check first?', options: ['Vendor\'s phone number', 'Whether the invoice number already exists in QBO', 'The vendor\'s credit score', 'Your bank balance'], correct: 1, explanation: 'Search for the invoice number before entering. Duplicate invoice numbers = duplicate payments â€” a costly mistake.' },
      { q: 'A vendor sent a credit for $150 (returned goods). How do you record it?', options: ['Delete the original bill', 'Create a Vendor Credit and apply it to the next payment', 'Record it as income', 'Subtract it from the next bill manually'], correct: 1, explanation: 'A Vendor Credit reduces what you owe. Apply it when paying bills â€” QBO shows it as an available credit against open bills.' },
      { q: 'The AP Aging shows a $2,000 bill that is 75 days old. What do you do?', options: ['Ignore it â€” it will sort itself out', 'Escalate immediately â€” this needs urgent payment or documentation', 'Delete the bill', 'Write it off'], correct: 1, explanation: '75 days old is critical. Late payments damage vendor relationships and may incur penalties. Escalate to your supervisor immediately.' },
      { q: 'What is the difference between Pay Bills and an Expense?', options: ['There is no difference', 'Pay Bills clears an existing AP balance; Expense records an immediate payment with no prior bill', 'Expense is only for cash purchases', 'Pay Bills is for credit cards only'], correct: 1, explanation: 'Pay Bills settles a previously recorded Bill (AP). Expense is used when no Bill was entered â€” the payment and the record happen simultaneously.' },
    ],
  },
  {
    id: 'cc-qb-m05', track: 'crash', title: 'Bank Reconciliation in QBO',
    subtitle: 'Step through the full QBO reconciliation workflow â€” match, adjust, and close with a zero difference.',
    moduleObjective: 'Complete a QBO bank reconciliation from start to finish, post adjusting entries, and confirm the $0 balance.',
    courseObjective: CC_QB_OBJ, crashId: 'cc-quickbooks', crashTitle: 'QuickBooks Online', level: 'Basic',
    xp: 175, duration: 14, module: 5, certArea: 'QuickBooks Online',
    keyTerms: [
      { term: 'Reconciliation Worksheet', definition: 'QBO\'s side-by-side view showing the statement balance and QBO register to be matched.' },
      { term: 'Beginning Balance', definition: 'The ending balance from last month\'s reconciliation. Must match the statement\'s opening balance exactly.' },
      { term: 'Ending Balance', definition: 'The closing balance from the bank statement for the period being reconciled.' },
      { term: 'Difference', definition: 'The gap between the adjusted statement balance and the adjusted book balance. Must be $0 to finish.' },
      { term: 'Undo Reconciliation', definition: 'Reverses a completed reconciliation. Use only when a prior period error must be corrected.' },
      { term: 'Reconciliation Report', definition: 'QBO auto-generates this after each reconciliation. Save it as PDF for the client file.' },
      { term: 'Mini Reconciliation', definition: 'Available when a beginning balance error exists. Lets you fix the opening balance without undoing past periods.' },
    ],
    content: `## Bank Reconciliation in QBO

### Step-by-Step QBO Reconciliation

\`\`\`
1. Accounting (left sidebar) > Reconcile
2. Select the account (checking, savings, credit card)
3. Enter:
   - Statement Ending Date
   - Ending Balance (from bank statement)
4. Verify Beginning Balance matches last statement
5. Start Reconciling
\`\`\`

---

### Inside the Reconciliation Worksheet

Two columns:
- **Payments and Credits** (left): QBO outflows to match to statement debits
- **Deposits and Other Credits** (right): QBO inflows to match to statement credits

For each transaction on the bank statement: **find it in QBO and check it off.**

- Checked = cleared
- Unchecked = outstanding (check issued but not cashed, deposit not yet on statement)

The **Difference** at top right must reach **$0.00** before you can click Finish Now.

---

### When the Difference Is Not Zero

| Cause | Fix |
|-------|-----|
| Missing transaction | Enter it in QBO, then come back |
| Wrong amount | Edit the transaction in QBO |
| Duplicate transaction | Void the duplicate |
| Bank error | Note it, contact the bank, adjust next period |
| Prior period error | Use Undo Reconciliation or Mini Recon |

Do NOT force a zero difference by creating a random journal entry. Fix the underlying cause.

---

### After Reconciliation

1. **Finish Now** (only when Difference = $0)
2. QBO auto-generates a Reconciliation Report
3. Export as PDF: Accounting > Reconcile > History by Account > view report > print/PDF
4. Save in client folder as: \`YYYY-MM-[Account]-Recon.pdf\`
5. Lock the period (Account Settings > Advanced > Close the Books)

---

### Credit Card Reconciliation

Same workflow â€” Accounting > Reconcile > select credit card account. The ending balance will be the statement balance (a liability, shown as positive on the statement). Match every charge and payment listed.`,
    quiz: [
      { q: 'Where do you start a bank reconciliation in QBO?', options: ['Banking > Update', 'Accounting > Reconcile', 'Reports > Trial Balance', '+ New > Journal Entry'], correct: 1, explanation: 'Accounting (left sidebar) > Reconcile > select account > enter statement date and ending balance.' },
      { q: 'The reconciliation Difference shows âˆ’$150. You should:', options: ['Create a journal entry for $150 to force zero', 'Find the missing or incorrect transaction and fix it', 'Click Finish Now â€” it will self-correct', 'Exclude $150 from the reconciliation'], correct: 1, explanation: 'Never force a zero with a journal entry. Find the actual cause â€” missing transaction, wrong amount, or duplicate.' },
      { q: 'The beginning balance on QBO\'s reconcile screen does not match the bank statement\'s opening balance. This means:', options: ['The bank made an error', 'A prior reconciliation was changed or a prior period transaction was edited', 'Start with a fresh company file', 'The date is wrong'], correct: 1, explanation: 'A changed beginning balance almost always means a prior period transaction was added, deleted, or edited after the period was closed.' },
      { q: 'After a successful reconciliation, what document should you save?', options: ['Bank statement only', 'The Reconciliation Report as PDF for the client file', 'A screenshot of the balance', 'Nothing â€” QBO keeps records automatically'], correct: 1, explanation: 'Save the QBO Reconciliation Report as PDF and file it. It is your documented proof that the period was reconciled.' },
      { q: 'Can you undo a QBO reconciliation?', options: ['No â€” once done it is permanent', 'Yes â€” Accounting > Reconcile > History by Account > Undo', 'Only with accountant access', 'Only within 24 hours'], correct: 1, explanation: 'Accounting > Reconcile > History by Account > Undo. Use this sparingly and only when a prior period error must be corrected.' },
    ],
  },
  {
    id: 'cc-qb-m06', track: 'crash', title: 'Reports & Financial Statements in QBO',
    subtitle: 'Run, read, customize, and export every report your client or employer needs from QuickBooks.',
    moduleObjective: 'Produce a complete financial report package (P&L, Balance Sheet, AR/AP Aging, Cash Flow) and customize each for the client.',
    courseObjective: CC_QB_OBJ, crashId: 'cc-quickbooks', crashTitle: 'QuickBooks Online', level: 'Basic',
    xp: 175, duration: 14, module: 6, certArea: 'QuickBooks Online',
    keyTerms: [
      { term: 'Profit and Loss (P&L)', definition: 'Shows revenue and expenses for a period. Your most-requested report.' },
      { term: 'Balance Sheet', definition: 'Shows all assets, liabilities, and equity at a specific date.' },
      { term: 'Cash Flow Statement', definition: 'Tracks actual cash in and out â€” operating, investing, and financing activities.' },
      { term: 'AR Aging Summary', definition: 'Lists every customer with an outstanding balance, grouped by how overdue.' },
      { term: 'AP Aging Summary', definition: 'Lists every vendor with an unpaid bill, grouped by how overdue.' },
      { term: 'Trial Balance', definition: 'Lists all accounts with their debit/credit balances. Used to verify the books before reports are finalized.' },
      { term: 'Custom Report', definition: 'A saved QBO report with your preferred filters, columns, and date range. Share via email or export.' },
    ],
    content: `## Reports & Financial Statements in QBO

### The Standard Monthly Report Package

| Report | Path | Purpose |
|--------|------|---------|
| Profit & Loss | Reports > Business Overview | Revenue, expenses, net income |
| Balance Sheet | Reports > Business Overview | Assets, liabilities, equity snapshot |
| Statement of Cash Flows | Reports > Business Overview | Cash in/out by category |
| AR Aging Summary | Reports > Who Owes You | Outstanding customer balances |
| AP Aging Summary | Reports > What You Owe | Outstanding vendor bills |
| Trial Balance | Reports > For My Accountant | Period accuracy verification |

---

### Customizing a P&L

1. Reports > Profit and Loss
2. Set **Report period** (e.g., This Month, Last Month, This Year)
3. Set **Comparison period** (e.g., Previous Year) to show % change
4. Click **Customize**:
   - Rows/Columns: add % of Income column
   - Filter: by Customer, Class, or Location
5. **Save Customizations** â€” name it "Monthly P&L â€” [Client Name]"

---

### Running a Budget vs. Actual Report

(Requires budget setup first)

Reports > Business Overview > Budget vs. Actuals > select budget > run

Shows how actual performance compares to plan. Variance column flags over/under budget.

---

### Exporting Reports

Every QBO report has:
- **Email** button â€” sends directly from QBO
- **Export** button â€” download as Excel or PDF
- **Print** button â€” print or save to PDF

Standard file naming: \`YYYY-MM-[ClientName]-[ReportType].pdf\`
Example: \`2026-10-AcmeInc-ProfitLoss.pdf\`

---

### Reading a P&L for Red Flags

| Red Flag | Meaning |
|----------|---------|
| Revenue trending down 3+ months | Investigate â€” pricing or volume issue |
| Gross margin declining | COGS increasing or pricing too low |
| OpEx growing faster than revenue | Efficiency problem |
| Net loss | Cannot continue indefinitely |
| One line item is zero (normally non-zero) | Missing entries or mis-categorization |

Your job: flag the anomaly, summarize it, and send the report to the right person.`,
    quiz: [
      { q: 'A client asks for "the financials." Minimum report package includes:', options: ['P&L only', 'P&L, Balance Sheet, and AR/AP Aging', 'Bank statement and trial balance', 'Budget only'], correct: 1, explanation: 'Standard monthly package: P&L (income), Balance Sheet (position), AR Aging (who owes you), AP Aging (what you owe). Minimum four reports.' },
      { q: 'You want to compare this month\'s expenses to last year. In QBO you:', options: ['Pull two separate reports and compare manually', 'Customize the P&L to add a comparison period column', 'Use the trial balance', 'Export to Excel and calculate manually'], correct: 1, explanation: 'QBO\'s P&L Customize option lets you add a prior period comparison column directly in the report.' },
      { q: 'The P&L shows Office Supplies at $0 this month but $500 last month. You should:', options: ['Assume no supplies were purchased', 'Flag it â€” investigate for missing entries or miscategorization', 'Close the books immediately', 'Adjust the budget'], correct: 1, explanation: 'Any recurring expense line suddenly at $0 is suspicious. Investigate before sending the report to leadership.' },
      { q: 'A client says "send me the books." Best practice is to:', options: ['Export the raw transaction list', 'Export P&L, Balance Sheet, AR Aging, AP Aging as PDFs', 'Share your QBO login', 'Print everything in the reports section'], correct: 1, explanation: 'The standard financial package (P&L, Balance Sheet, AR/AP Aging) summarizes the books in a way the client can act on.' },
      { q: 'Where is the Trial Balance in QBO?', options: ['Reports > Business Overview', 'Reports > For My Accountant', 'Reports > Who Owes You', 'Accounting > Reconcile'], correct: 1, explanation: 'Reports > For My Accountant > Trial Balance. It\'s designed for accountant/bookkeeper use â€” verifies all account balances before producing client reports.' },
    ],
  },
  {
    id: 'cc-qb-m07', track: 'crash', title: 'Month-End Close in QBO',
    subtitle: 'Execute the full QuickBooks month-end close workflow â€” reconcile, post adjustments, lock, and deliver reports.',
    moduleObjective: 'Complete a full QBO month-end close and deliver a finalized report package.',
    courseObjective: CC_QB_OBJ, crashId: 'cc-quickbooks', crashTitle: 'QuickBooks Online', level: 'Basic',
    xp: 175, duration: 12, module: 7, certArea: 'QuickBooks Online',
    keyTerms: [
      { term: 'Period Lock', definition: 'Setting in QBO (Account Settings > Advanced > Close the Books) that requires a password to edit closed periods.' },
      { term: 'Reclassify Transactions', definition: 'Accountant-only tool to bulk-move transactions to the correct account without editing each individually.' },
      { term: 'Adjusting Journal Entry', definition: 'Manual journal entry posted at period end to correct or add accruals, depreciation, and other adjustments.' },
      { term: 'Write Off Invoice', definition: 'QBO workflow to zero out an uncollectable AR balance using a credit memo to Bad Debt Expense.' },
      { term: 'Voiding vs. Deleting', definition: 'Void keeps the record (shows $0 with a VOID note). Delete removes it entirely. Always void, never delete.' },
      { term: 'Accountant Copy', definition: 'A version of the QBO file your accountant can work in without affecting the live books.' },
      { term: 'Closing Checklist', definition: 'A documented step-by-step list to ensure no close step is missed each period.' },
    ],
    content: `## Month-End Close in QBO

### QBO Month-End Close Checklist

\`\`\`
â–¡ 1. Enter all transactions for the period (verify nothing is missing)
â–¡ 2. Process all bank feed transactions to zero in For Review
â–¡ 3. Reconcile all bank accounts (difference = $0)
â–¡ 4. Reconcile all credit card accounts (difference = $0)
â–¡ 5. Review AR Aging â€” apply any unapplied payments
â–¡ 6. Review AP Aging â€” confirm no overdue bills need escalation
â–¡ 7. Post adjusting journal entries (accruals, prepaid amortization, depreciation)
â–¡ 8. Verify Undeposited Funds = $0
â–¡ 9. Run Trial Balance â€” confirm it balances
â–¡ 10. Review P&L for anomalies (zeros where they shouldn't be, large variances)
â–¡ 11. Review Balance Sheet â€” verify equity ties to prior period + net income
â–¡ 12. Export and save reconciliation reports
â–¡ 13. Lock the period: Gear > Account and Settings > Advanced > Close the Books
â–¡ 14. Export and send report package to client/supervisor
\`\`\`

---

### Posting an Adjusting Journal Entry

\`\`\`
+ New > Journal Entry
  > Journal Date: last day of the period
  > Entry No: use consistent numbering (AJE-2026-10-001)
  > Line 1: Dr. [Expense Account] [amount]
  > Line 2: Cr. [Liability/Asset Account] [amount]
  > Memo: clear description of why this entry exists
  > Save
\`\`\`

Every AJE must have a memo. "Adjustment" is not a memo â€” be specific.

---

### Writing Off a Bad Debt in QBO

1. Create a **Credit Memo** for the customer
2. Set the account to **Bad Debt Expense** (create this account if needed)
3. Apply the credit memo to the uncollectable invoice
4. The invoice is now zero â€” bad debt is recorded as an expense

---

### Locking the Period

Gear > Account and Settings > Advanced > Close the Books > set closing date > set password

Any edit to a prior period will require this password. If someone asks to edit a closed period:
1. Determine why
2. Consult supervisor
3. Never unlock without documented approval

---

### Delivering the Report Package

\`\`\`
Folder: [Client Name] / [YYYY-MM]
Files:
  - YYYY-MM-[Client]-ProfitLoss.pdf
  - YYYY-MM-[Client]-BalanceSheet.pdf
  - YYYY-MM-[Client]-ARAgingSummary.pdf
  - YYYY-MM-[Client]-APAgingSummary.pdf
  - YYYY-MM-[Client]-Recon-[BankName].pdf
\`\`\`

Send with a brief 3-line summary: revenue, net income, cash balance. Clients should never have to dig for the key numbers.`,
    quiz: [
      { q: 'When should you lock the QBO period?', options: ['At the start of the month', 'After all close steps are completed and the report package is approved', 'Only at year-end', 'Before reconciliation'], correct: 1, explanation: 'Lock only after reconciliation, adjusting entries, report review, and supervisor approval. Locking early blocks legitimate corrections.' },
      { q: 'Every adjusting journal entry memo should:', options: ['Say "Adjustment"', 'Specifically describe WHY the entry exists (what it corrects or records)', 'Be left blank for the accountant', 'Reference only the account name'], correct: 1, explanation: 'Vague memos make future audits and reviews impossible. Document WHY: "Accrue Oct wages paid Nov 5" is good; "adjustment" is not.' },
      { q: 'A client asks you to edit a transaction from a locked period without explanation. You should:', options: ['Edit it â€” client requests take priority', 'Unlock and edit without question', 'Ask for the reason; do not unlock without documented approval', 'Delete the transaction instead'], correct: 2, explanation: 'Period locks exist to protect financial integrity. Require documented reason and supervisor approval before unlocking.' },
      { q: 'Undeposited Funds shows $1,500 at month-end. This means:', options: ['Everything is fine', 'Payments were received but the corresponding bank deposit has not been posted', 'There is a bank error', 'Revenue is understated'], correct: 1, explanation: 'Undeposited Funds should be zero after posting all deposits. An uncleared balance means a bank deposit step was missed.' },
      { q: 'What is the correct file naming for a October 2026 P&L for "Acme Inc"?', options: ['P&L-October.pdf', '2026-10-AcmeInc-ProfitLoss.pdf', 'ProfitLoss_Acme.pdf', 'Acme-October-Report.pdf'], correct: 1, explanation: 'Use YYYY-MM-Client-ReportType.pdf. Date-first naming sorts files chronologically; client name keeps multi-client folders organized.' },
    ],
  },
  {
    id: 'cc-qb-m08', track: 'crash', title: 'Advanced QBO: Automation & AI Integration',
    subtitle: 'Use QBO advanced features, receipt capture, AI tools, and automation to handle more clients in less time.',
    moduleObjective: 'Build an automated QBO workflow using rules, receipt capture, AI drafting, and reporting automation.',
    courseObjective: CC_QB_OBJ, crashId: 'cc-quickbooks', crashTitle: 'QuickBooks Online', level: 'Masters',
    xp: 200, duration: 14, module: 8, certArea: 'QuickBooks Online',
    keyTerms: [
      { term: 'QBO Receipt Capture', definition: 'Built-in feature to photograph receipts via mobile app. OCR extracts data and creates draft transactions.' },
      { term: 'Auto-Add Rules', definition: 'Bank Rules set to automatically add matching transactions without manual review. Use with caution.' },
      { term: 'Recurring Transactions', definition: 'Scheduled QBO transactions that auto-post on a defined schedule â€” invoices, bills, journal entries.' },
      { term: 'Class Tracking', definition: 'Tag transactions by department, project, or location for segment-level P&L reporting.' },
      { term: 'Custom Fields', definition: 'Add fields to invoices and transactions specific to the client\'s business (PO number, project code, etc.).' },
      { term: 'QBO API / Integrations', definition: 'QBO connects to 750+ apps â€” payroll (Gusto), CRM (Salesforce), time tracking (TSheets), e-commerce (Shopify).' },
      { term: 'Batch Actions', definition: 'Select multiple transactions in QBO and apply the same action (categorize, delete, export) at once.' },
    ],
    content: `## Advanced QBO: Automation & AI Integration

### Level Up: Automations That Save 5+ Hours/Week

| Automation | Setup | Time Saved |
|-----------|-------|-----------|
| Bank Rules (recurring expenses) | Banking > Rules | 30 min/month per rule |
| Recurring Invoices | + New > Invoice > Make Recurring | Invoice creation eliminated |
| Recurring Bills | + New > Bill > Make Recurring | Bill entry eliminated |
| Recurring Journal Entries | + New > JE > Make Recurring | Monthly AJEs automated |
| QBO Receipt Capture | Mobile app > Camera | Receipt entry eliminated |
| Invoice Reminders | Account Settings > Sales | AR follow-up automated |

---

### Setting Up a Recurring Invoice

\`\`\`
+ New > Invoice > fill in all details
> At bottom: Make Recurring
  > Template name
  > Type: Scheduled (auto-sends), Reminded (notifies you), Unscheduled (saves for later)
  > Interval: Monthly, weekly, etc.
  > Start/End date
  > Save Template
\`\`\`

Client gets invoiced automatically. You review and confirm in the Templates list.

---

### Receipt Capture Workflow

1. Client photographs receipt with QBO mobile app
2. QBO OCR extracts: vendor, date, amount, payment method
3. Draft expense appears in your review queue
4. You verify and approve in 5 seconds
5. Receipt auto-attached to the transaction

**For high-volume clients:** Use Dext or Hubdoc â€” more powerful OCR and client portal.

---

### AI Prompts Built for QBO Workflows

**Decode an unknown bank transaction:**
> "This QBO bank feed line says: 'WPY*QUICKBOOK 800-286-6800 CA'. What is it and which account should I post it to?"

**Write a client-ready P&L summary:**
> "Here is my client's October P&L [paste]. Write a 3-sentence plain-English summary: revenue, key expenses, net income. Note the biggest change from last month."

**Build a QBO closing checklist:**
> "Build a detailed QBO Online month-end close checklist for a service business on accrual basis with 5 employees and a business credit card."

**Explain a QBO error message:**
> "QBO is showing 'Discrepancy detected in beginning balance.' Explain what this means and the step-by-step fix."

---

### Scaling: Handle More Clients Without More Hours

| Challenge | Solution |
|-----------|---------|
| 10 clients Ã— 1hr bank feed review/month | Bank Rules â†’ 10 min/client |
| Monthly invoice creation | Recurring Templates â†’ 0 min |
| Report package preparation | Saved Custom Reports â†’ 5 min export |
| Client receipt collection | QBO mobile / Dext â†’ no manual entry |
| AR follow-up emails | Claude prompts â†’ 2 min/client |

With automation + AI, a skilled bookkeeper can handle 3â€“4Ã— the client load of a non-automated one. That is your competitive advantage on the job market.`,
    quiz: [
      { q: 'A client pays the same $3,500 monthly retainer invoice every month. Best approach?', options: ['Create the invoice manually each month', 'Set up a Recurring Invoice Template on a monthly schedule', 'Copy last month\'s invoice each time', 'Have the client remind you each month'], correct: 1, explanation: 'Recurring Invoice Templates auto-generate the invoice on schedule. Zero manual work for a repeating charge.' },
      { q: 'QBO receipt capture uses which technology to extract data from photos?', options: ['Manual data entry by QBO staff', 'OCR (Optical Character Recognition) to read vendor, date, and amount', 'AI that connects to vendor systems', 'Barcode scanning only'], correct: 1, explanation: 'QBO uses OCR to extract structured data from receipt photos â€” vendor name, date, amount. Creates a draft transaction for your review.' },
      { q: 'You use "Auto-Add" bank rules. Best practice for managing them?', options: ['Never use Auto-Add â€” too risky', 'Review the auto-added transactions weekly to catch any mis-categorizations', 'Set all rules to Auto-Add for maximum efficiency', 'Only use for amounts under $10'], correct: 1, explanation: 'Auto-Add is efficient but requires regular spot-checks. A rule can mis-fire on an unusual transaction â€” weekly review catches errors before they compound.' },
      { q: 'A client asks for their "monthly numbers." You should send:', options: ['A screenshot of the dashboard', 'P&L, Balance Sheet, AR/AP Aging as PDFs with a 3-line summary', 'The raw transaction export', 'Just the bank reconciliation'], correct: 1, explanation: 'Professional report delivery: the standard package + a brief narrative. The 3-line summary helps non-financial clients act on the numbers.' },
      { q: 'Which tool is best for high-volume receipt processing with a dedicated client portal?', options: ['QBO mobile app only', 'Dext or Hubdoc â€” more powerful OCR and client portal', 'Email receipts manually', 'Google Drive shared folder'], correct: 1, explanation: 'For high-volume clients, Dext/Hubdoc offer a dedicated client-facing portal, better OCR, and deeper QBO integration than QBO\'s built-in receipt capture.' },
    ],
  },
]