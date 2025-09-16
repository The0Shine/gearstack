-- Additional indexes and database functions for GearStack

-- =============================================
-- PERFORMANCE INDEXES
-- =============================================

-- Full-text search indexes
CREATE INDEX idx_products_search ON products USING gin(to_tsvector('english', name || ' ' || COALESCE(description, '')));
CREATE INDEX idx_products_specs_search ON product_specifications USING gin(to_tsvector('english', spec_name || ' ' || spec_value));

-- Composite indexes for common queries
CREATE INDEX idx_products_category_status_price ON products(category_id, status, base_price);
CREATE INDEX idx_products_brand_status_featured ON products(brand_id, status, featured);
CREATE INDEX idx_user_behaviors_user_action_created ON user_behaviors(user_id, action_type, created_at);

-- =============================================
-- UTILITY FUNCTIONS
-- =============================================

-- Function to update product view count
CREATE OR REPLACE FUNCTION increment_product_views(product_id BIGINT)
RETURNS VOID AS $$
BEGIN
    UPDATE products 
    SET view_count = view_count + 1, updated_at = CURRENT_TIMESTAMP
    WHERE id = product_id;
END;
$$ LANGUAGE plpgsql;

-- Function to calculate average rating
CREATE OR REPLACE FUNCTION calculate_average_rating(product_id BIGINT)
RETURNS DECIMAL(3,2) AS $$
DECLARE
    avg_rating DECIMAL(3,2);
BEGIN
    SELECT ROUND(AVG(rating::DECIMAL), 2) INTO avg_rating
    FROM reviews 
    WHERE product_id = calculate_average_rating.product_id;
    
    RETURN COALESCE(avg_rating, 0);
END;
$$ LANGUAGE plpgsql;

-- Function to check product availability
CREATE OR REPLACE FUNCTION check_product_availability(product_id BIGINT, requested_quantity INTEGER)
RETURNS BOOLEAN AS $$
DECLARE
    available_stock INTEGER;
BEGIN
    SELECT stock_quantity INTO available_stock
    FROM products 
    WHERE id = product_id AND status = 'active';
    
    RETURN COALESCE(available_stock, 0) >= requested_quantity;
END;
$$ LANGUAGE plpgsql;

-- =============================================
-- TRIGGERS
-- =============================================

-- Trigger to update product updated_at timestamp
CREATE OR REPLACE FUNCTION update_product_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_product_timestamp
    BEFORE UPDATE ON products
    FOR EACH ROW
    EXECUTE FUNCTION update_product_timestamp();

-- Trigger to update user profile timestamp
CREATE OR REPLACE FUNCTION update_user_profile_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_user_profile_timestamp
    BEFORE UPDATE ON user_profiles
    FOR EACH ROW
    EXECUTE FUNCTION update_user_profile_timestamp();

-- =============================================
-- VIEWS FOR COMMON QUERIES
-- =============================================

-- View for product details with brand and category
CREATE VIEW product_details AS
SELECT 
    p.id,
    p.name,
    p.slug,
    p.description,
    p.short_description,
    p.base_price,
    p.sale_price,
    p.stock_quantity,
    p.status,
    p.featured,
    p.view_count,
    p.created_at,
    b.name as brand_name,
    b.slug as brand_slug,
    c.name as category_name,
    c.slug as category_slug,
    calculate_average_rating(p.id) as average_rating,
    (SELECT COUNT(*) FROM reviews WHERE product_id = p.id) as review_count
FROM products p
LEFT JOIN brands b ON p.brand_id = b.id
LEFT JOIN categories c ON p.category_id = c.id;

-- View for user order history
CREATE VIEW user_order_history AS
SELECT 
    o.id as order_id,
    o.user_id,
    o.order_number,
    o.status,
    o.total_amount,
    o.created_at,
    COUNT(oi.id) as item_count
FROM orders o
LEFT JOIN order_items oi ON o.id = oi.order_id
GROUP BY o.id, o.user_id, o.order_number, o.status, o.total_amount, o.created_at;
