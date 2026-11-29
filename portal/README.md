# Suthra Paani Management Portal

Water bottle distribution management (ERP) for Suthra Paani: customers, daily sales, invoices, payments,
bottle deliveries and returns, inventory, expenses, vendors, staff and riders, accounts and reports.

- **Backend:** PHP 8 + MySQL/MariaDB (runs on normal cPanel hosting, no extra software needed)
- **Frontend:** React app (pre-built; you only upload files)
- **Pakistan setup:** Rs. (PKR), DD-MM-YYYY, Asia/Karachi, +92 phone numbers, Cash / Bank Transfer / JazzCash / Easypaisa / Other

## Install on cPanel (about 10 minutes)

1. **Database.** In cPanel → *MySQL Databases*: create a database and a user, then add the user to the
   database with **ALL PRIVILEGES**. (Your database `devsynxc_zahh` and user `devsynxc_zahh` already exist.
   Change that user's password there, because it was shared in chat.)
2. **Upload.** Download `release/suthra-paani-portal.zip` from this repository. In cPanel → *File Manager*,
   create a folder such as `public_html/portal`, upload the zip into it and choose **Extract**.
3. **Run setup.** Open `https://YOUR-DOMAIN/portal/api/install.php`. Enter:
   - Database host `localhost`, database name, database user and password
   - Business details, bottle prices and current stock
   - Your admin name, username and password
4. **Delete** `api/install.php` in File Manager after setup succeeds.
5. Open `https://YOUR-DOMAIN/portal/` and log in.

The database password is saved only on your server in `api/config.php` (never in Git).

### After installing
- **Settings → Business & invoice:** logo, phone, address, invoice prefix, invoice footer, opening cash/bank.
- **Settings → Bottle sizes & prices:** sizes, default prices, returnable or not.
- **Settings → Areas / Expense categories / Users & roles.**
- **Email:** create a mailbox in cPanel (e.g. `billing@yourdomain.com`), then turn on email in Settings and enter it as the "From" address.
- **Backups:** Settings → Backup & restore → *Download backup now* (do this weekly).

## User roles
| Role | Can do |
|------|--------|
| Admin | Everything, including users, business settings, backup/restore |
| Manager | All records, edits/cancels, expenses, vendors, accounts, all reports, prices |
| Employee | Sales, customers, payments, deliveries, bottle returns, basic reports |

## Business rules built in
- Every sale belongs to a customer, or is marked walk-in (walk-ins must pay in full).
- Invoice numbers are automatic and unique (e.g. `SP-000001`).
- Payments are applied to the chosen invoice, then opening balance, then oldest invoices. Extra money is kept as advance
  and applied to the next invoice automatically. An invoice is **paid only when its full amount is received**.
- Revenue is counted once when invoiced. Cash/bank change only when money is received or paid.
- Bottle deliveries and empty returns are tracked separately. A customer cannot return more bottles than they hold,
  and duplicate entries are flagged.
- Editing a sale updates the invoice, balances and bottle records. Cancelling/voiding keeps the record with a reason,
  and every change is written to the audit log.

## Development
```bash
cd portal
npm install
npm run build        # builds dist/ and release/suthra-paani-portal.zip
```
Local test: `php -S 127.0.0.1:8098 -t dist`, then open `/api/install.php`.
