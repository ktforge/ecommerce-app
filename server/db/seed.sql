-- sample data so the product endpoints have something to return
INSERT INTO categories (name) VALUES
  ('Electronics'),
  ('Clothing'),
  ('Home'),
  ('Books');

INSERT INTO products (name, description, price, stock, category_id, image_url) VALUES
  ('Wireless Earbuds', 'Bluetooth earbuds with a charging case', 49.99, 25, 1, '/images/products/wireless-earbuds.svg'),
  ('USB-C Charger', '30W fast charger', 19.99, 40, 1, '/images/products/usb-c-charger.svg'),
  ('Mechanical Keyboard', 'Tactile switches with backlight', 89.99, 10, 1, '/images/products/mechanical-keyboard.svg'),
  ('Hoodie', 'Heavyweight cotton hoodie', 39.99, 30, 2, '/images/products/hoodie.svg'),
  ('Running Shoes', 'Lightweight daily trainers', 74.99, 15, 2, '/images/products/running-shoes.svg'),
  ('Desk Lamp', 'LED lamp with three brightness levels', 29.99, 20, 3, '/images/products/desk-lamp.svg'),
  ('Coffee Mug', '12 oz ceramic mug', 12.99, 50, 3, '/images/products/coffee-mug.svg'),
  ('JavaScript Guide', 'Beginner friendly JavaScript book', 24.99, 12, 4, '/images/products/javascript-guide.svg');