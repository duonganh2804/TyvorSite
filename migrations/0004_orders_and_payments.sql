-- TYVOR by Saolatek — E-Commerce Catalog, Orders & Payment Foundation
-- Monetary values are stored as integers: VND in dong, USD in cents.

CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT NOT NULL UNIQUE,
    sku TEXT NOT NULL UNIQUE,
    name_en TEXT NOT NULL,
    name_vi TEXT NOT NULL,
    category TEXT NOT NULL DEFAULT '',
    price_vnd INTEGER NOT NULL DEFAULT 0,
    price_usd_cents INTEGER NOT NULL DEFAULT 0,
    stock_qty INTEGER NOT NULL DEFAULT 0,
    sale_mode TEXT NOT NULL DEFAULT 'quote_only'
        CHECK (sale_mode IN ('quote_only', 'preorder', 'in_stock', 'disabled')),
    image_url TEXT NOT NULL DEFAULT '',
    is_active INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS payment_methods (
    code TEXT PRIMARY KEY,
    name_en TEXT NOT NULL,
    name_vi TEXT NOT NULL,
    description_en TEXT NOT NULL DEFAULT '',
    description_vi TEXT NOT NULL DEFAULT '',
    currencies TEXT NOT NULL DEFAULT 'VND',
    is_enabled INTEGER NOT NULL DEFAULT 0,
    sort_order INTEGER NOT NULL DEFAULT 10,
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_code TEXT NOT NULL UNIQUE,
    user_id INTEGER,
    quote_id INTEGER,
    customer_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL DEFAULT '',
    company TEXT NOT NULL DEFAULT '',
    shipping_address TEXT NOT NULL DEFAULT '',
    shipping_city TEXT NOT NULL DEFAULT '',
    shipping_country TEXT NOT NULL DEFAULT 'VN',
    need_vat_invoice INTEGER NOT NULL DEFAULT 0,
    vat_company_name TEXT NOT NULL DEFAULT '',
    vat_tax_code TEXT NOT NULL DEFAULT '',
    vat_address TEXT NOT NULL DEFAULT '',
    currency TEXT NOT NULL DEFAULT 'VND' CHECK (currency IN ('VND', 'USD')),
    subtotal_amount INTEGER NOT NULL DEFAULT 0,
    shipping_fee INTEGER NOT NULL DEFAULT 0,
    discount_amount INTEGER NOT NULL DEFAULT 0,
    vat_amount INTEGER NOT NULL DEFAULT 0,
    total_amount INTEGER NOT NULL DEFAULT 0,
    payment_method TEXT NOT NULL DEFAULT 'vietqr_bank',
    payment_status TEXT NOT NULL DEFAULT 'unpaid'
        CHECK (payment_status IN ('unpaid', 'pending', 'paid', 'failed', 'refunded', 'cancelled')),
    order_status TEXT NOT NULL DEFAULT 'pending'
        CHECK (order_status IN ('pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled')),
    shipping_carrier TEXT NOT NULL DEFAULT '',
    tracking_number TEXT NOT NULL DEFAULT '',
    notes TEXT NOT NULL DEFAULT '',
    paid_at TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    FOREIGN KEY (quote_id) REFERENCES quotes(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS order_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER NOT NULL,
    product_id INTEGER,
    sku TEXT NOT NULL,
    product_name TEXT NOT NULL,
    variant_label TEXT NOT NULL DEFAULT '',
    unit_price INTEGER NOT NULL DEFAULT 0,
    quantity INTEGER NOT NULL DEFAULT 1 CHECK (quantity > 0),
    line_total INTEGER NOT NULL DEFAULT 0,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS payments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    payment_code TEXT NOT NULL UNIQUE,
    order_id INTEGER NOT NULL,
    provider TEXT NOT NULL DEFAULT 'vietqr_bank',
    provider_txn_id TEXT,
    transfer_content TEXT NOT NULL DEFAULT '',
    amount INTEGER NOT NULL DEFAULT 0,
    currency TEXT NOT NULL DEFAULT 'VND' CHECK (currency IN ('VND', 'USD')),
    status TEXT NOT NULL DEFAULT 'pending'
        CHECK (status IN ('pending', 'succeeded', 'failed', 'expired', 'refunded')),
    checkout_url TEXT NOT NULL DEFAULT '',
    qr_code_url TEXT NOT NULL DEFAULT '',
    raw_payload_json TEXT NOT NULL DEFAULT '{}',
    paid_at TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_email ON orders(email);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(order_status, payment_status);
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_payments_order_id ON payments(order_id);
CREATE INDEX IF NOT EXISTS idx_payments_transfer_content ON payments(transfer_content);
CREATE UNIQUE INDEX IF NOT EXISTS idx_payments_provider_txn
    ON payments(provider, provider_txn_id)
    WHERE provider_txn_id IS NOT NULL;

-- Seed 5 TYVOR products (prices = 0 until public pricing is activated)
INSERT OR IGNORE INTO products (slug, sku, name_en, name_vi, category, price_vnd, price_usd_cents, stock_qty, sale_mode, image_url)
VALUES
    ('tyvor-v1-base', 'TVR-V1-BASE', 'TYVOR V1 (Base Edition)', 'TYVOR V1 (Bản Tiêu Chuẩn)', 'Base Controller', 0, 0, 0, 'quote_only', '/assets/tyvor/products/tyvor-v1-clean-studio.jpg'),
    ('tyvor-edu-diy-kit', 'TVR-EDU-KIT', 'TYVOR Edu DIY Kit', 'TYVOR Edu DIY Kit', 'Education DIY Kit', 0, 0, 0, 'preorder', '/assets/tyvor/products/tyvor-edu-kit-1.jpg'),
    ('tyvor-pro-gamepad', 'TVR-PRO-GP', 'TYVOR Pro (Gamepad Edition)', 'TYVOR Pro (Bản Gamepad)', 'Pro Gamepad', 0, 0, 0, 'preorder', '/assets/tyvor/products/tyvor-pro-gamepad-1.jpg'),
    ('tyvor-tab-7', 'TVR-TAB-7', 'TYVOR Tab 7 (Android 7")', 'TYVOR Tab 7 (Android 7")', '7" Android Smart RC', 0, 0, 0, 'quote_only', '/assets/tyvor/products/tyvor-tab-7-1.jpg'),
    ('tyvor-gcs-10', 'TVR-GCS-10', 'TYVOR GCS 10 (10" GCS)', 'TYVOR GCS 10 (Trạm 10")', '10" Ground Control Station', 0, 0, 0, 'quote_only', '/assets/tyvor/products/tyvor-gcs-10-1.jpg');

-- Seed ready-to-enable payment methods (Vietnam + International)
INSERT OR IGNORE INTO payment_methods (code, name_en, name_vi, description_en, description_vi, currencies, is_enabled, sort_order)
VALUES
    ('vietqr_bank', 'Bank Transfer (VietQR)', 'Chuyển khoản ngân hàng (VietQR)', 'Instant 0% fee bank transfer via VietQR with auto-generated order reference.', 'Chuyển khoản nhanh 24/7 qua mã VietQR (phí 0%), tự động điền nội dung đơn hàng.', 'VND', 1, 1),
    ('payos', 'PayOS (Auto VietQR)', 'PayOS (VietQR tự động)', 'Automated VietQR checkout with instant webhook confirmation.', 'Thanh toán VietQR tự động xác nhận đơn tức thì qua PayOS.', 'VND', 0, 2),
    ('vnpay', 'VNPay (ATM / Visa / QR)', 'VNPay (Thẻ ATM / Visa / QR)', 'Domestic ATM cards, Visa/Mastercard, and VNPay-QR.', 'Thẻ ATM nội địa, Visa/Mastercard và ví VNPay-QR.', 'VND', 0, 3),
    ('stripe', 'Stripe (International Card)', 'Stripe (Thẻ quốc tế USD)', 'Visa, Mastercard, Apple Pay & Google Pay for international orders.', 'Visa, Mastercard, Apple Pay cho khách hàng quốc tế (USD).', 'USD', 0, 4),
    ('cod', 'Cash on Delivery (COD)', 'Thanh toán khi nhận hàng (COD)', 'Pay in cash upon delivery within Vietnam.', 'Thanh toán tiền mặt khi nhận hàng (nội địa Việt Nam).', 'VND', 0, 5);
