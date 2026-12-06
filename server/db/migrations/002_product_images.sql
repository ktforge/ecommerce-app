-- path to each product's picture, served from the client's public folder
ALTER TABLE products ADD COLUMN image_url TEXT;

UPDATE products SET image_url = '/images/products/wireless-earbuds.svg' WHERE name = 'Wireless Earbuds';
UPDATE products SET image_url = '/images/products/usb-c-charger.svg' WHERE name = 'USB-C Charger';
UPDATE products SET image_url = '/images/products/mechanical-keyboard.svg' WHERE name = 'Mechanical Keyboard';
UPDATE products SET image_url = '/images/products/hoodie.svg' WHERE name = 'Hoodie';
UPDATE products SET image_url = '/images/products/running-shoes.svg' WHERE name = 'Running Shoes';
UPDATE products SET image_url = '/images/products/desk-lamp.svg' WHERE name = 'Desk Lamp';
UPDATE products SET image_url = '/images/products/coffee-mug.svg' WHERE name = 'Coffee Mug';
UPDATE products SET image_url = '/images/products/javascript-guide.svg' WHERE name = 'JavaScript Guide';
