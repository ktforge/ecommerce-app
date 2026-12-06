-- the stripe payment that paid for this order, unique so one payment can't make two orders
ALTER TABLE orders ADD COLUMN stripe_payment_id VARCHAR(255) UNIQUE;
