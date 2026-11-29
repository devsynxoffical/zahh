# ZAHH Management Portal

Water bottle distribution management (ERP) for ZAHH: customers, daily sales, invoices, payments,
bottle deliveries and returns, inventory, expenses, vendors, staff and riders, accounts and reports.

- **Backend:** PHP 8 + MySQL/MariaDB (runs on normal cPanel hosting, no extra software needed)
- **Frontend:** React app (pre-built; you only upload files)
- **Pakistan setup:** Rs. (PKR), DD-MM-YYYY, Asia/Karachi, +92 phone numbers, Cash / Bank Transfer / JazzCash / Easypaisa / Other

## Install on cPanel (about 10 minutes)

1. **Database.** In cPanel → *MySQL Databases*, make sure the database and user exist and the user is added to the
   database with **ALL PRIVILEGES**.
2. **Database settings in `.env`.** The portal reads its database connection from `api/.env`:
   ```
   DB_HOST=localhost
   DB_PORT=3306
   DB_NAME=cpaneluser_dbname
   DB_USER=cpaneluser_dbuser
   DB_PASS="your-database-password"
   APP_DEBUG=false
   ```
   Copy `api/.env.example` to `api/.env` and fill it in (or use the ready-made zip that already contains it).
   `api/.htaccess` blocks `.env` from being opened in a browser. Never commit `.env` to Git.
3. **Upload.** In cPanel → *File Manager*, create `public_html/portal`, upload the zip there and choose **Extract**.
4. **Create the tables.** Open `https://YOUR-DOMAIN/portal/api/install.php`. It shows the database it found in `.env`;
   enter your business details and your admin username and password, then press **Install portal**.
5. **Delete** `api/install.php` in File Manager.
6. Open `https://YOUR-DOMAIN/portal/` and log in.

If you change the database password in cPanel later, edit `DB_PASS` in `api/.env` (File Manager → Edit).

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
- Invoice numbers are automatic and unique (e.g. `ZAHH-000001`).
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
npm run build        # builds dist/ and release/zahh-portal.zip (no secrets)
```
Local test: `php -S 127.0.0.1:8098 -t dist`, then open `/api/install.php`.
