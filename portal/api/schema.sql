-- ZAHH Management Portal - database schema
-- MySQL 5.7+ / MariaDB 10.3+ (InnoDB, utf8mb4)

SET NAMES utf8mb4;

CREATE TABLE IF NOT EXISTS settings (
  k VARCHAR(64) NOT NULL PRIMARY KEY,
  v TEXT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS counters (
  name VARCHAR(32) NOT NULL PRIMARY KEY,
  next_val INT UNSIGNED NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS staff (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  phone VARCHAR(20) NULL,
  cnic VARCHAR(20) NULL,
  job_role VARCHAR(60) NOT NULL DEFAULT 'Rider',
  salary DECIMAL(12,2) NOT NULL DEFAULT 0,
  joining_date DATE NULL,
  status ENUM('active','inactive') NOT NULL DEFAULT 'active',
  notes TEXT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_staff_cnic (cnic)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  username VARCHAR(60) NOT NULL,
  email VARCHAR(160) NULL,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('admin','manager','employee') NOT NULL DEFAULT 'employee',
  staff_id INT UNSIGNED NULL,
  active TINYINT(1) NOT NULL DEFAULT 1,
  failed_logins INT NOT NULL DEFAULT 0,
  locked_until DATETIME NULL,
  last_login DATETIME NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_users_username (username),
  CONSTRAINT fk_users_staff FOREIGN KEY (staff_id) REFERENCES staff(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS areas (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(80) NOT NULL,
  active TINYINT(1) NOT NULL DEFAULT 1,
  UNIQUE KEY uq_areas_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS bottle_types (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(60) NOT NULL,
  size_label VARCHAR(30) NOT NULL DEFAULT '',
  pack_size INT NOT NULL DEFAULT 1,
  default_price DECIMAL(12,2) NOT NULL DEFAULT 0,
  bottle_price DECIMAL(12,2) NOT NULL DEFAULT 0,
  returnable TINYINT(1) NOT NULL DEFAULT 1,
  active TINYINT(1) NOT NULL DEFAULT 1,
  sort_order INT NOT NULL DEFAULT 0,
  UNIQUE KEY uq_bottle_types_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS expense_categories (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(80) NOT NULL,
  is_direct_cost TINYINT(1) NOT NULL DEFAULT 0,
  active TINYINT(1) NOT NULL DEFAULT 1,
  UNIQUE KEY uq_expense_categories_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS customers (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  code VARCHAR(20) NOT NULL,
  name VARCHAR(120) NOT NULL,
  mobile VARCHAR(20) NULL,
  whatsapp VARCHAR(20) NULL,
  address TEXT NULL,
  area_id INT UNSIGNED NULL,
  customer_type ENUM('Home','Shop','Office','Hotel','Restaurant','Other') NOT NULL DEFAULT 'Home',
  bottle_type_id INT UNSIGNED NULL,
  bottle_price DECIMAL(12,2) NOT NULL DEFAULT 0,
  opening_balance DECIMAL(12,2) NOT NULL DEFAULT 0,
  opening_bottles INT NOT NULL DEFAULT 0,
  security_deposit DECIMAL(12,2) NOT NULL DEFAULT 0,
  delivery_days VARCHAR(40) NOT NULL DEFAULT '',
  notes TEXT NULL,
  status ENUM('active','inactive') NOT NULL DEFAULT 'active',
  created_by INT UNSIGNED NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_customers_code (code),
  KEY ix_customers_mobile (mobile),
  KEY ix_customers_name (name),
  CONSTRAINT fk_customers_area FOREIGN KEY (area_id) REFERENCES areas(id) ON DELETE SET NULL,
  CONSTRAINT fk_customers_bottle FOREIGN KEY (bottle_type_id) REFERENCES bottle_types(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS orders (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  customer_id INT UNSIGNED NOT NULL,
  order_date DATE NOT NULL,
  bottle_type_id INT UNSIGNED NULL,
  qty INT NOT NULL DEFAULT 1,
  unit ENUM('pet','bottle') NOT NULL DEFAULT 'pet',
  rider_id INT UNSIGNED NULL,
  status ENUM('pending','delivered','cancelled') NOT NULL DEFAULT 'pending',
  sale_id INT UNSIGNED NULL,
  notes TEXT NULL,
  created_by INT UNSIGNED NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY ix_orders_date (order_date),
  CONSTRAINT fk_orders_customer FOREIGN KEY (customer_id) REFERENCES customers(id),
  CONSTRAINT fk_orders_bottle FOREIGN KEY (bottle_type_id) REFERENCES bottle_types(id) ON DELETE SET NULL,
  CONSTRAINT fk_orders_rider FOREIGN KEY (rider_id) REFERENCES staff(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS sales (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  customer_id INT UNSIGNED NULL,
  is_walk_in TINYINT(1) NOT NULL DEFAULT 0,
  walk_in_name VARCHAR(120) NULL,
  walk_in_phone VARCHAR(20) NULL,
  sale_date DATE NOT NULL,
  subtotal DECIMAL(12,2) NOT NULL DEFAULT 0,
  discount DECIMAL(12,2) NOT NULL DEFAULT 0,
  delivery_charges DECIMAL(12,2) NOT NULL DEFAULT 0,
  total DECIMAL(12,2) NOT NULL DEFAULT 0,
  rider_id INT UNSIGNED NULL,
  order_id INT UNSIGNED NULL,
  notes TEXT NULL,
  status ENUM('active','cancelled') NOT NULL DEFAULT 'active',
  cancel_reason VARCHAR(255) NULL,
  cancelled_at DATETIME NULL,
  cancelled_by INT UNSIGNED NULL,
  created_by INT UNSIGNED NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY ix_sales_date (sale_date),
  KEY ix_sales_customer (customer_id),
  CONSTRAINT fk_sales_customer FOREIGN KEY (customer_id) REFERENCES customers(id),
  CONSTRAINT fk_sales_rider FOREIGN KEY (rider_id) REFERENCES staff(id) ON DELETE SET NULL,
  CONSTRAINT chk_sales_party CHECK (customer_id IS NOT NULL OR is_walk_in = 1)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS sale_items (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  sale_id INT UNSIGNED NOT NULL,
  bottle_type_id INT UNSIGNED NULL,
  description VARCHAR(160) NOT NULL,
  unit ENUM('pet','bottle','item') NOT NULL DEFAULT 'pet',
  pack_size INT NOT NULL DEFAULT 1,
  qty INT NOT NULL,
  bottles INT NOT NULL DEFAULT 0,
  unit_price DECIMAL(12,2) NOT NULL,
  line_total DECIMAL(12,2) NOT NULL,
  returnable TINYINT(1) NOT NULL DEFAULT 0,
  empties_collected INT NOT NULL DEFAULT 0,
  KEY ix_sale_items_sale (sale_id),
  CONSTRAINT fk_sale_items_sale FOREIGN KEY (sale_id) REFERENCES sales(id) ON DELETE CASCADE,
  CONSTRAINT fk_sale_items_bottle FOREIGN KEY (bottle_type_id) REFERENCES bottle_types(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS invoices (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  invoice_no VARCHAR(30) NOT NULL,
  sale_id INT UNSIGNED NOT NULL,
  customer_id INT UNSIGNED NULL,
  invoice_date DATE NOT NULL,
  total DECIMAL(12,2) NOT NULL DEFAULT 0,
  previous_balance DECIMAL(12,2) NOT NULL DEFAULT 0,
  paid_amount DECIMAL(12,2) NOT NULL DEFAULT 0,
  balance DECIMAL(12,2) NOT NULL DEFAULT 0,
  status ENUM('unpaid','partial','paid','cancelled') NOT NULL DEFAULT 'unpaid',
  public_token CHAR(32) NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_invoices_no (invoice_no),
  UNIQUE KEY uq_invoices_sale (sale_id),
  UNIQUE KEY uq_invoices_token (public_token),
  KEY ix_invoices_customer (customer_id),
  KEY ix_invoices_status (status),
  CONSTRAINT fk_invoices_sale FOREIGN KEY (sale_id) REFERENCES sales(id),
  CONSTRAINT fk_invoices_customer FOREIGN KEY (customer_id) REFERENCES customers(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS payments (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  receipt_no VARCHAR(30) NOT NULL,
  customer_id INT UNSIGNED NULL,
  invoice_id INT UNSIGNED NULL,
  sale_id INT UNSIGNED NULL,
  payment_date DATE NOT NULL,
  amount DECIMAL(12,2) NOT NULL,
  method ENUM('Cash','Bank Transfer','JazzCash','Easypaisa','Other') NOT NULL DEFAULT 'Cash',
  reference VARCHAR(120) NULL,
  received_by INT UNSIGNED NULL,
  notes TEXT NULL,
  status ENUM('active','void') NOT NULL DEFAULT 'active',
  void_reason VARCHAR(255) NULL,
  created_by INT UNSIGNED NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_payments_receipt (receipt_no),
  KEY ix_payments_date (payment_date),
  KEY ix_payments_customer (customer_id),
  CONSTRAINT fk_payments_customer FOREIGN KEY (customer_id) REFERENCES customers(id),
  CONSTRAINT fk_payments_invoice FOREIGN KEY (invoice_id) REFERENCES invoices(id),
  CONSTRAINT fk_payments_staff FOREIGN KEY (received_by) REFERENCES staff(id) ON DELETE SET NULL,
  CONSTRAINT chk_payments_amount CHECK (amount > 0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- How each payment is applied: to an invoice, or (invoice_id NULL) to the opening balance.
-- payment_id NULL = a negative opening balance (advance) applied as credit.
CREATE TABLE IF NOT EXISTS payment_allocations (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  customer_id INT UNSIGNED NULL,
  payment_id INT UNSIGNED NULL,
  invoice_id INT UNSIGNED NULL,
  amount DECIMAL(12,2) NOT NULL,
  KEY ix_alloc_payment (payment_id),
  KEY ix_alloc_invoice (invoice_id),
  KEY ix_alloc_customer (customer_id),
  CONSTRAINT fk_alloc_payment FOREIGN KEY (payment_id) REFERENCES payments(id) ON DELETE CASCADE,
  CONSTRAINT fk_alloc_invoice FOREIGN KEY (invoice_id) REFERENCES invoices(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS vendors (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  phone VARCHAR(20) NULL,
  address TEXT NULL,
  products VARCHAR(255) NULL,
  purchase_price DECIMAL(12,2) NOT NULL DEFAULT 0,
  opening_balance DECIMAL(12,2) NOT NULL DEFAULT 0,
  status ENUM('active','inactive') NOT NULL DEFAULT 'active',
  notes TEXT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_vendors_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS purchases (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  vendor_id INT UNSIGNED NOT NULL,
  purchase_date DATE NOT NULL,
  item VARCHAR(160) NOT NULL,
  bottle_type_id INT UNSIGNED NULL,
  stock_state ENUM('empty','full') NOT NULL DEFAULT 'empty',
  unit ENUM('pet','bottle') NOT NULL DEFAULT 'pet',
  qty DECIMAL(12,2) NOT NULL DEFAULT 1,
  unit_price DECIMAL(12,2) NOT NULL DEFAULT 0,
  total DECIMAL(12,2) NOT NULL DEFAULT 0,
  category_id INT UNSIGNED NULL,
  notes TEXT NULL,
  status ENUM('active','void') NOT NULL DEFAULT 'active',
  void_reason VARCHAR(255) NULL,
  created_by INT UNSIGNED NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY ix_purchases_date (purchase_date),
  CONSTRAINT fk_purchases_vendor FOREIGN KEY (vendor_id) REFERENCES vendors(id),
  CONSTRAINT fk_purchases_bottle FOREIGN KEY (bottle_type_id) REFERENCES bottle_types(id) ON DELETE SET NULL,
  CONSTRAINT fk_purchases_category FOREIGN KEY (category_id) REFERENCES expense_categories(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS vendor_payments (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  voucher_no VARCHAR(30) NOT NULL,
  vendor_id INT UNSIGNED NOT NULL,
  payment_date DATE NOT NULL,
  amount DECIMAL(12,2) NOT NULL,
  method ENUM('Cash','Bank Transfer','JazzCash','Easypaisa','Other') NOT NULL DEFAULT 'Cash',
  reference VARCHAR(120) NULL,
  notes TEXT NULL,
  status ENUM('active','void') NOT NULL DEFAULT 'active',
  void_reason VARCHAR(255) NULL,
  created_by INT UNSIGNED NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_vendor_payments_no (voucher_no),
  KEY ix_vendor_payments_date (payment_date),
  CONSTRAINT fk_vendor_payments_vendor FOREIGN KEY (vendor_id) REFERENCES vendors(id),
  CONSTRAINT chk_vendor_payments_amount CHECK (amount > 0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS expenses (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(160) NOT NULL,
  category_id INT UNSIGNED NOT NULL,
  amount DECIMAL(12,2) NOT NULL,
  expense_date DATE NOT NULL,
  method ENUM('Cash','Bank Transfer','JazzCash','Easypaisa','Other') NOT NULL DEFAULT 'Cash',
  vendor_id INT UNSIGNED NULL,
  staff_id INT UNSIGNED NULL,
  paid_to VARCHAR(120) NULL,
  description TEXT NULL,
  attachment VARCHAR(255) NULL,
  notes TEXT NULL,
  status ENUM('active','deleted') NOT NULL DEFAULT 'active',
  delete_reason VARCHAR(255) NULL,
  created_by INT UNSIGNED NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY ix_expenses_date (expense_date),
  CONSTRAINT fk_expenses_category FOREIGN KEY (category_id) REFERENCES expense_categories(id),
  CONSTRAINT fk_expenses_vendor FOREIGN KEY (vendor_id) REFERENCES vendors(id) ON DELETE SET NULL,
  CONSTRAINT fk_expenses_staff FOREIGN KEY (staff_id) REFERENCES staff(id) ON DELETE SET NULL,
  CONSTRAINT chk_expenses_amount CHECK (amount > 0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Every bottle stock change. Deltas move bottles between states:
-- full (filled, in stock), empty (in stock), customer (with customers), damaged, lost.
CREATE TABLE IF NOT EXISTS bottle_movements (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  movement_date DATE NOT NULL,
  type ENUM('opening','customer_opening','purchase','fill','delivery','return','damage','lost','adjust') NOT NULL,
  bottle_type_id INT UNSIGNED NOT NULL,
  customer_id INT UNSIGNED NULL,
  sale_id INT UNSIGNED NULL,
  purchase_id INT UNSIGNED NULL,
  staff_id INT UNSIGNED NULL,
  qty INT NOT NULL,
  d_full INT NOT NULL DEFAULT 0,
  d_empty INT NOT NULL DEFAULT 0,
  d_customer INT NOT NULL DEFAULT 0,
  d_damaged INT NOT NULL DEFAULT 0,
  d_lost INT NOT NULL DEFAULT 0,
  notes VARCHAR(255) NULL,
  status ENUM('active','void') NOT NULL DEFAULT 'active',
  void_reason VARCHAR(255) NULL,
  created_by INT UNSIGNED NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY ix_bm_date (movement_date),
  KEY ix_bm_customer (customer_id),
  KEY ix_bm_sale (sale_id),
  CONSTRAINT fk_bm_bottle FOREIGN KEY (bottle_type_id) REFERENCES bottle_types(id),
  CONSTRAINT fk_bm_customer FOREIGN KEY (customer_id) REFERENCES customers(id),
  CONSTRAINT fk_bm_staff FOREIGN KEY (staff_id) REFERENCES staff(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS audit_logs (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NULL,
  user_name VARCHAR(120) NULL,
  action VARCHAR(40) NOT NULL,
  entity VARCHAR(40) NOT NULL,
  entity_id INT UNSIGNED NULL,
  details MEDIUMTEXT NULL,
  ip VARCHAR(45) NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY ix_audit_entity (entity, entity_id),
  KEY ix_audit_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
