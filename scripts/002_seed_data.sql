-- Insert sample restaurants
INSERT INTO public.restaurants (id, name, description, image_url, category, rating, delivery_time, delivery_fee) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'Mario''s Pizza Palace', 'Authentic Italian pizza made with fresh ingredients', '/bustling-pizza-restaurant.png', 'Italian', 4.5, '25-35 min', 2.99),
('550e8400-e29b-41d4-a716-446655440002', 'Burger Junction', 'Gourmet burgers and crispy fries', '/burger-restaurant.png', 'American', 4.2, '20-30 min', 1.99),
('550e8400-e29b-41d4-a716-446655440003', 'Sakura Sushi', 'Fresh sushi and Japanese cuisine', '/bustling-sushi-restaurant.png', 'Japanese', 4.7, '30-40 min', 3.99),
('550e8400-e29b-41d4-a716-446655440004', 'Taco Fiesta', 'Authentic Mexican tacos and burritos', '/vibrant-mexican-restaurant.png', 'Mexican', 4.3, '15-25 min', 1.49);

-- Insert sample menu items for Mario's Pizza Palace
INSERT INTO public.menu_items (restaurant_id, name, description, price, image_url, category) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'Margherita Pizza', 'Classic pizza with tomato sauce, mozzarella, and fresh basil', 14.99, '/margherita-pizza.png', 'Pizza'),
('550e8400-e29b-41d4-a716-446655440001', 'Pepperoni Pizza', 'Traditional pepperoni pizza with mozzarella cheese', 16.99, '/pepperoni-pizza.png', 'Pizza'),
('550e8400-e29b-41d4-a716-446655440001', 'Caesar Salad', 'Fresh romaine lettuce with Caesar dressing and croutons', 8.99, '/caesar-salad.png', 'Salad'),
('550e8400-e29b-41d4-a716-446655440001', 'Garlic Bread', 'Toasted bread with garlic butter and herbs', 5.99, '/garlic-bread.png', 'Appetizer');

-- Insert sample menu items for Burger Junction
INSERT INTO public.menu_items (restaurant_id, name, description, price, image_url, category) VALUES
('550e8400-e29b-41d4-a716-446655440002', 'Classic Burger', 'Beef patty with lettuce, tomato, and special sauce', 12.99, '/classic-burger.png', 'Burger'),
('550e8400-e29b-41d4-a716-446655440002', 'Cheese Burger', 'Classic burger with melted cheddar cheese', 13.99, '/cheese-burger.png', 'Burger'),
('550e8400-e29b-41d4-a716-446655440002', 'Crispy Fries', 'Golden crispy french fries', 4.99, '/crispy-fries.png', 'Side'),
('550e8400-e29b-41d4-a716-446655440002', 'Chicken Wings', 'Spicy buffalo chicken wings', 9.99, '/chicken-wings.png', 'Appetizer');

-- Insert sample menu items for Sakura Sushi
INSERT INTO public.menu_items (restaurant_id, name, description, price, image_url, category) VALUES
('550e8400-e29b-41d4-a716-446655440003', 'Salmon Roll', 'Fresh salmon with avocado and cucumber', 8.99, '/salmon-roll.png', 'Sushi'),
('550e8400-e29b-41d4-a716-446655440003', 'Tuna Sashimi', 'Fresh tuna slices served with wasabi', 12.99, '/tuna-sashimi.png', 'Sashimi'),
('550e8400-e29b-41d4-a716-446655440003', 'Miso Soup', 'Traditional Japanese soup with tofu and seaweed', 3.99, '/miso-soup.png', 'Soup'),
('550e8400-e29b-41d4-a716-446655440003', 'Chicken Teriyaki', 'Grilled chicken with teriyaki sauce and rice', 15.99, '/chicken-teriyaki.png', 'Main');

-- Insert sample menu items for Taco Fiesta
INSERT INTO public.menu_items (restaurant_id, name, description, price, image_url, category) VALUES
('550e8400-e29b-41d4-a716-446655440004', 'Beef Tacos', 'Three soft tacos with seasoned beef and toppings', 9.99, '/beef-tacos.png', 'Taco'),
('550e8400-e29b-41d4-a716-446655440004', 'Chicken Burrito', 'Large burrito with grilled chicken and beans', 11.99, '/chicken-burrito.png', 'Burrito'),
('550e8400-e29b-41d4-a716-446655440004', 'Guacamole & Chips', 'Fresh guacamole with tortilla chips', 6.99, '/guacamole-chips.png', 'Appetizer'),
('550e8400-e29b-41d4-a716-446655440004', 'Quesadilla', 'Cheese quesadilla with sour cream and salsa', 8.99, '/quesadilla.png', 'Main');
