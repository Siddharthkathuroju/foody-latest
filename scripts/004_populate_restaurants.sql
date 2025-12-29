-- First, let's check if we have any restaurants
DO $$
BEGIN
    RAISE NOTICE 'Current restaurant count: %', (SELECT COUNT(*) FROM public.restaurants);
END $$;

-- Insert sample restaurants with proper conflict handling
INSERT INTO public.restaurants (id, name, description, image_url, category, rating, delivery_time, delivery_fee) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'Mario''s Pizza Palace', 'Authentic Italian pizza made with fresh ingredients', '/placeholder.svg?height=200&width=300', 'Italian', 4.5, '25-35 min', 2.99),
('550e8400-e29b-41d4-a716-446655440002', 'Burger Junction', 'Gourmet burgers and crispy fries', '/placeholder.svg?height=200&width=300', 'American', 4.2, '20-30 min', 1.99),
('550e8400-e29b-41d4-a716-446655440003', 'Sakura Sushi', 'Fresh sushi and Japanese cuisine', '/placeholder.svg?height=200&width=300', 'Japanese', 4.7, '30-40 min', 3.99),
('550e8400-e29b-41d4-a716-446655440004', 'Taco Fiesta', 'Authentic Mexican tacos and burritos', '/placeholder.svg?height=200&width=300', 'Mexican', 4.3, '15-25 min', 1.49),
('550e8400-e29b-41d4-a716-446655440005', 'Dragon Palace', 'Traditional Chinese cuisine with modern flair', '/placeholder.svg?height=200&width=300', 'Chinese', 4.4, '30-45 min', 2.49),
('550e8400-e29b-41d4-a716-446655440006', 'Curry House', 'Authentic Indian spices and flavors', '/placeholder.svg?height=200&width=300', 'Indian', 4.6, '25-40 min', 2.99)
ON CONFLICT (id) DO NOTHING;

-- Insert sample menu items for Mario's Pizza Palace
INSERT INTO public.menu_items (restaurant_id, name, description, price, image_url, category, available) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'Margherita Pizza', 'Classic pizza with tomato sauce, mozzarella, and fresh basil', 14.99, '/placeholder.svg?height=150&width=200', 'Pizza', true),
('550e8400-e29b-41d4-a716-446655440001', 'Pepperoni Pizza', 'Traditional pepperoni pizza with mozzarella cheese', 16.99, '/placeholder.svg?height=150&width=200', 'Pizza', true),
('550e8400-e29b-41d4-a716-446655440001', 'Caesar Salad', 'Fresh romaine lettuce with Caesar dressing and croutons', 8.99, '/placeholder.svg?height=150&width=200', 'Salad', true),
('550e8400-e29b-41d4-a716-446655440001', 'Garlic Bread', 'Toasted bread with garlic butter and herbs', 5.99, '/placeholder.svg?height=150&width=200', 'Appetizer', true)
ON CONFLICT DO NOTHING;

-- Insert sample menu items for Burger Junction
INSERT INTO public.menu_items (restaurant_id, name, description, price, image_url, category, available) VALUES
('550e8400-e29b-41d4-a716-446655440002', 'Classic Burger', 'Beef patty with lettuce, tomato, and special sauce', 12.99, '/placeholder.svg?height=150&width=200', 'Burger', true),
('550e8400-e29b-41d4-a716-446655440002', 'Cheese Burger', 'Classic burger with melted cheddar cheese', 13.99, '/placeholder.svg?height=150&width=200', 'Burger', true),
('550e8400-e29b-41d4-a716-446655440002', 'Crispy Fries', 'Golden crispy french fries', 4.99, '/placeholder.svg?height=150&width=200', 'Side', true),
('550e8400-e29b-41d4-a716-446655440002', 'Chicken Wings', 'Spicy buffalo chicken wings', 9.99, '/placeholder.svg?height=150&width=200', 'Appetizer', true)
ON CONFLICT DO NOTHING;

-- Insert sample menu items for Sakura Sushi
INSERT INTO public.menu_items (restaurant_id, name, description, price, image_url, category, available) VALUES
('550e8400-e29b-41d4-a716-446655440003', 'Salmon Roll', 'Fresh salmon with avocado and cucumber', 8.99, '/placeholder.svg?height=150&width=200', 'Sushi', true),
('550e8400-e29b-41d4-a716-446655440003', 'Tuna Sashimi', 'Fresh tuna slices served with wasabi', 12.99, '/placeholder.svg?height=150&width=200', 'Sashimi', true),
('550e8400-e29b-41d4-a716-446655440003', 'Miso Soup', 'Traditional Japanese soup with tofu and seaweed', 3.99, '/placeholder.svg?height=150&width=200', 'Soup', true),
('550e8400-e29b-41d4-a716-446655440003', 'Chicken Teriyaki', 'Grilled chicken with teriyaki sauce and rice', 15.99, '/placeholder.svg?height=150&width=200', 'Main', true)
ON CONFLICT DO NOTHING;

-- Insert sample menu items for Taco Fiesta
INSERT INTO public.menu_items (restaurant_id, name, description, price, image_url, category, available) VALUES
('550e8400-e29b-41d4-a716-446655440004', 'Beef Tacos', 'Three soft tacos with seasoned beef and toppings', 9.99, '/placeholder.svg?height=150&width=200', 'Taco', true),
('550e8400-e29b-41d4-a716-446655440004', 'Chicken Burrito', 'Large burrito with grilled chicken and beans', 11.99, '/placeholder.svg?height=150&width=200', 'Burrito', true),
('550e8400-e29b-41d4-a716-446655440004', 'Guacamole & Chips', 'Fresh guacamole with tortilla chips', 6.99, '/placeholder.svg?height=150&width=200', 'Appetizer', true),
('550e8400-e29b-41d4-a716-446655440004', 'Quesadilla', 'Cheese quesadilla with sour cream and salsa', 8.99, '/placeholder.svg?height=150&width=200', 'Main', true)
ON CONFLICT DO NOTHING;

-- Insert sample menu items for Dragon Palace
INSERT INTO public.menu_items (restaurant_id, name, description, price, image_url, category, available) VALUES
('550e8400-e29b-41d4-a716-446655440005', 'Sweet & Sour Pork', 'Crispy pork with sweet and sour sauce', 13.99, '/placeholder.svg?height=150&width=200', 'Main', true),
('550e8400-e29b-41d4-a716-446655440005', 'Kung Pao Chicken', 'Spicy chicken with peanuts and vegetables', 12.99, '/placeholder.svg?height=150&width=200', 'Main', true),
('550e8400-e29b-41d4-a716-446655440005', 'Fried Rice', 'Wok-fried rice with eggs and vegetables', 8.99, '/placeholder.svg?height=150&width=200', 'Rice', true),
('550e8400-e29b-41d4-a716-446655440005', 'Spring Rolls', 'Crispy vegetable spring rolls', 6.99, '/placeholder.svg?height=150&width=200', 'Appetizer', true)
ON CONFLICT DO NOTHING;

-- Insert sample menu items for Curry House
INSERT INTO public.menu_items (restaurant_id, name, description, price, image_url, category, available) VALUES
('550e8400-e29b-41d4-a716-446655440006', 'Chicken Tikka Masala', 'Creamy tomato curry with tender chicken', 14.99, '/placeholder.svg?height=150&width=200', 'Curry', true),
('550e8400-e29b-41d4-a716-446655440006', 'Lamb Biryani', 'Fragrant basmati rice with spiced lamb', 16.99, '/placeholder.svg?height=150&width=200', 'Rice', true),
('550e8400-e29b-41d4-a716-446655440006', 'Naan Bread', 'Fresh baked Indian flatbread', 3.99, '/placeholder.svg?height=150&width=200', 'Bread', true),
('550e8400-e29b-41d4-a716-446655440006', 'Samosas', 'Crispy pastries filled with spiced vegetables', 5.99, '/placeholder.svg?height=150&width=200', 'Appetizer', true)
ON CONFLICT DO NOTHING;

-- Verify the data was inserted
DO $$
BEGIN
    RAISE NOTICE 'Final restaurant count: %', (SELECT COUNT(*) FROM public.restaurants);
    RAISE NOTICE 'Final menu items count: %', (SELECT COUNT(*) FROM public.menu_items);
END $$;
