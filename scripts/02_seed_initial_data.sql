-- Seed initial data for TechHub E-commerce
-- Basic categories, component types, and sample data

-- =============================================
-- SEED CATEGORIES
-- =============================================

INSERT INTO categories (name, slug, parent_id, icon, description, sort_order) VALUES
-- Main categories
('Processors', 'processors', NULL, 'cpu', 'CPUs and processors for all computing needs', 1),
('Graphics Cards', 'graphics-cards', NULL, 'gpu', 'Graphics cards and video cards', 2),
('Motherboards', 'motherboards', NULL, 'motherboard', 'Motherboards for all socket types', 3),
('Memory', 'memory', NULL, 'ram', 'RAM and memory modules', 4),
('Storage', 'storage', NULL, 'storage', 'SSDs, HDDs, and storage solutions', 5),
('Power Supplies', 'power-supplies', NULL, 'psu', 'Power supply units', 6),
('Cases', 'cases', NULL, 'case', 'PC cases and enclosures', 7),
('Cooling', 'cooling', NULL, 'cooling', 'CPU coolers and case fans', 8),
('Peripherals', 'peripherals', NULL, 'peripheral', 'Keyboards, mice, monitors', 9),
('Laptops', 'laptops', NULL, 'laptop', 'Gaming and professional laptops', 10);

-- Sub-categories for processors
INSERT INTO categories (name, slug, parent_id, description, sort_order) VALUES
('Intel Processors', 'intel-processors', 1, 'Intel CPUs', 1),
('AMD Processors', 'amd-processors', 1, 'AMD CPUs', 2);

-- Sub-categories for graphics cards
INSERT INTO categories (name, slug, parent_id, description, sort_order) VALUES
('NVIDIA Graphics', 'nvidia-graphics', 2, 'NVIDIA GPUs', 1),
('AMD Graphics', 'amd-graphics', 2, 'AMD GPUs', 2);

-- =============================================
-- SEED BRANDS
-- =============================================

INSERT INTO brands (name, slug, logo_url, description, website, country, founded_year) VALUES
('Intel', 'intel', '/brands/intel.png', 'Leading processor manufacturer', 'https://intel.com', 'USA', 1968),
('AMD', 'amd', '/brands/amd.png', 'Advanced processor and graphics solutions', 'https://amd.com', 'USA', 1969),
('NVIDIA', 'nvidia', '/brands/nvidia.png', 'Graphics processing leader', 'https://nvidia.com', 'USA', 1993),
('ASUS', 'asus', '/brands/asus.png', 'Computer hardware and electronics', 'https://asus.com', 'Taiwan', 1989),
('MSI', 'msi', '/brands/msi.png', 'Gaming hardware specialist', 'https://msi.com', 'Taiwan', 1986),
('Gigabyte', 'gigabyte', '/brands/gigabyte.png', 'Motherboard and graphics card manufacturer', 'https://gigabyte.com', 'Taiwan', 1986),
('Corsair', 'corsair', '/brands/corsair.png', 'Gaming peripherals and components', 'https://corsair.com', 'USA', 1994),
('G.Skill', 'gskill', '/brands/gskill.png', 'Memory module specialist', 'https://gskill.com', 'Taiwan', 1989);

-- =============================================
-- SEED COMPONENT TYPES
-- =============================================

INSERT INTO component_types (name, slug, icon, is_required, sort_order) VALUES
('CPU', 'cpu', 'cpu', TRUE, 1),
('Motherboard', 'motherboard', 'motherboard', TRUE, 2),
('Memory', 'memory', 'ram', TRUE, 3),
('Graphics Card', 'graphics-card', 'gpu', FALSE, 4),
('Storage', 'storage', 'storage', TRUE, 5),
('Power Supply', 'power-supply', 'psu', TRUE, 6),
('Case', 'case', 'case', TRUE, 7),
('CPU Cooler', 'cpu-cooler', 'cooling', TRUE, 8),
('Case Fans', 'case-fans', 'fan', FALSE, 9);

-- =============================================
-- SEED SAMPLE PRODUCTS
-- =============================================

-- Sample Intel CPU
INSERT INTO products (name, slug, brand_id, category_id, sku, description, short_description, base_price, stock_quantity, warranty_months, status, featured) VALUES
('Intel Core i7-13700K', 'intel-core-i7-13700k', 1, 1, 'INTEL-I7-13700K', 
'High-performance 13th generation Intel processor with 16 cores and 24 threads. Perfect for gaming and content creation.',
'16-core, 24-thread processor with up to 5.4GHz boost clock',
12500000, 50, 36, 'active', TRUE);

-- Sample AMD CPU
INSERT INTO products (name, slug, brand_id, category_id, sku, description, short_description, base_price, stock_quantity, warranty_months, status, featured) VALUES
('AMD Ryzen 7 7700X', 'amd-ryzen-7-7700x', 2, 1, 'AMD-R7-7700X',
'8-core, 16-thread processor built on advanced 5nm technology. Excellent for gaming and productivity.',
'8-core, 16-thread processor with up to 5.4GHz boost',
10800000, 35, 36, 'active', TRUE);

-- Sample NVIDIA GPU
INSERT INTO products (name, slug, brand_id, category_id, sku, description, short_description, base_price, stock_quantity, warranty_months, status, featured) VALUES
('NVIDIA GeForce RTX 4070', 'nvidia-rtx-4070', 3, 2, 'NVIDIA-RTX-4070',
'Powerful graphics card with ray tracing and DLSS 3. Perfect for 1440p gaming.',
'12GB GDDR6X graphics card with ray tracing support',
18500000, 25, 24, 'active', TRUE);

-- =============================================
-- SEED PRODUCT SPECIFICATIONS
-- =============================================

-- Intel i7-13700K specs
INSERT INTO product_specifications (product_id, spec_group, spec_name, spec_value, spec_unit, is_key_spec, sort_order) VALUES
(1, 'Performance', 'Cores', '16', 'cores', TRUE, 1),
(1, 'Performance', 'Threads', '24', 'threads', TRUE, 2),
(1, 'Performance', 'Base Clock', '3.4', 'GHz', TRUE, 3),
(1, 'Performance', 'Boost Clock', '5.4', 'GHz', TRUE, 4),
(1, 'Technical', 'Socket', 'LGA1700', '', TRUE, 5),
(1, 'Technical', 'Process', '10nm', '', FALSE, 6),
(1, 'Technical', 'TDP', '125', 'W', TRUE, 7);

-- AMD Ryzen 7 7700X specs
INSERT INTO product_specifications (product_id, spec_group, spec_name, spec_value, spec_unit, is_key_spec, sort_order) VALUES
(2, 'Performance', 'Cores', '8', 'cores', TRUE, 1),
(2, 'Performance', 'Threads', '16', 'threads', TRUE, 2),
(2, 'Performance', 'Base Clock', '4.5', 'GHz', TRUE, 3),
(2, 'Performance', 'Boost Clock', '5.4', 'GHz', TRUE, 4),
(2, 'Technical', 'Socket', 'AM5', '', TRUE, 5),
(2, 'Technical', 'Process', '5nm', '', FALSE, 6),
(2, 'Technical', 'TDP', '105', 'W', TRUE, 7);

-- RTX 4070 specs
INSERT INTO product_specifications (product_id, spec_group, spec_name, spec_value, spec_unit, is_key_spec, sort_order) VALUES
(3, 'Performance', 'Memory', '12', 'GB', TRUE, 1),
(3, 'Performance', 'Memory Type', 'GDDR6X', '', TRUE, 2),
(3, 'Performance', 'Base Clock', '1920', 'MHz', TRUE, 3),
(3, 'Performance', 'Boost Clock', '2475', 'MHz', TRUE, 4),
(3, 'Technical', 'Interface', 'PCIe 4.0 x16', '', TRUE, 5),
(3, 'Features', 'Ray Tracing', 'Yes', '', TRUE, 6),
(3, 'Features', 'DLSS', '3.0', '', TRUE, 7);

-- =============================================
-- SEED COMPATIBILITY RULES
-- =============================================

INSERT INTO compatibility_rules (component_type_1_id, component_type_2_id, rule_type, condition_json, confidence_score, created_by) VALUES
-- CPU and Motherboard socket compatibility
(1, 2, 'compatible', '{"cpu_socket": "LGA1700", "motherboard_socket": "LGA1700"}', 1.00, 'admin'),
(1, 2, 'compatible', '{"cpu_socket": "AM5", "motherboard_socket": "AM5"}', 1.00, 'admin'),
(1, 2, 'incompatible', '{"cpu_socket": "LGA1700", "motherboard_socket": "AM5"}', 1.00, 'admin'),

-- Memory and Motherboard compatibility
(3, 2, 'compatible', '{"memory_type": "DDR5", "motherboard_memory": "DDR5"}', 1.00, 'admin'),
(3, 2, 'compatible', '{"memory_type": "DDR4", "motherboard_memory": "DDR4"}', 1.00, 'admin'),
(3, 2, 'incompatible', '{"memory_type": "DDR5", "motherboard_memory": "DDR4"}', 1.00, 'admin');
