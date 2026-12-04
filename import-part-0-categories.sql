BEGIN;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('10kw', '10Kw Inverters', '10kw', '10Kw Inverters products', 1, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('11kw-inverters', '11Kw Inverters', '11kw-inverters', '11Kw Inverters products', 2, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('12v-batteries', '12V Batteries', '12v-batteries', '12V Batteries products', 3, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('3-6kw-inverters', '3.6kw Inverters', '3-6kw-inverters', '3.6kw Inverters products', 4, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('3kw-inverters', '3kw Inverters', '3kw-inverters', '3kw Inverters products', 5, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('4kw-inverters', '4Kw Inverters', '4kw-inverters', '4Kw Inverters products', 6, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('5kw-inverters', '5Kw Inverters', '5kw-inverters', '5Kw Inverters products', 7, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('6kw-inverters', '6Kw Inverters', '6kw-inverters', '6Kw Inverters products', 8, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('8kw-inverters', '8Kw Inverters', '8kw-inverters', '8Kw Inverters products', 9, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('dc-breakers', 'AC & DC Breakers', 'dc-breakers', 'AC & DC Breakers products', 10, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('air-conditioning-appliances', 'Air Conditioning Appliances', 'air-conditioning-appliances', 'Air Conditioning Appliances products', 11, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('air-freshner', 'Air Freshner', 'air-freshner', 'Air Freshner products', 12, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('alladin-x-knox-exclusive-deals', 'Alladin X Knox  - Exclusive Deals', 'alladin-x-knox-exclusive-deals', 'Alladin X Knox  - Exclusive Deals products', 13, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('apex-lithium-battery', 'Apex Lithium Battery', 'apex-lithium-battery', 'Apex Lithium Battery products', 14, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('azadi-sale-2025', 'AZADI SALE: Up to 14% OFF on Tomzn, Mora, and CNC products', 'azadi-sale-2025', 'AZADI SALE: Up to 14% OFF on Tomzn, Mora, and CNC products products', 15, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('basic-tools', 'Basic Tools', 'basic-tools', 'Basic Tools products', 16, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('battery-chargers', 'Battery Chargers', 'battery-chargers', 'Battery Chargers products', 17, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('bh-smith', 'BH Smith', 'bh-smith', 'BH Smith products', 18, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('blenders', 'Blenders', 'blenders', 'Blenders products', 19, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('brushers-and-dusters', 'Brushers and Dusters', 'brushers-and-dusters', 'Brushers and Dusters products', 20, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('calculators', 'Calculators', 'calculators', 'Calculators products', 21, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('camelion-brand', 'Camelion : Brand', 'camelion-brand', 'Camelion : Brand products', 22, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('cameras-security-systems-cctv-cameras-ip-cameras-security-accessories', 'Cameras & Security Systems | CCTV Cameras, IP Cameras & Security Accessories', 'cameras-security-systems-cctv-cameras-ip-cameras-security-accessories', 'Cameras & Security Systems | CCTV Cameras, IP Cameras & Security Accessories products', 23, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('canadiansolar-brand', 'CanadianSolar : Brand', 'canadiansolar-brand', 'CanadianSolar : Brand products', 24, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('casio-brand', 'Casio : Brand', 'casio-brand', 'Casio : Brand products', 25, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('cells', 'Cells', 'cells', 'Cells products', 26, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('cells-and-batteries', 'Cells and Batteries', 'cells-and-batteries', 'Cells and Batteries products', 27, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('busbar', 'Cells Connectors', 'busbar', 'Cells Connectors products', 28, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('chairs', 'Chairs', 'chairs', 'Chairs products', 29, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('changeover', 'Changeover', 'changeover', 'Changeover products', 30, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('chint-brand', 'CHINT : Brand', 'chint-brand', 'CHINT : Brand products', 31, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('choppers-food-processores', 'Choppers & Food Processores', 'choppers-food-processores', 'Choppers & Food Processores products', 32, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('cleaning', 'Cleaning', 'cleaning', 'Cleaning products', 33, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('cnc-electric-products-brand', 'CNC Electric Products: Brand', 'cnc-electric-products-brand', 'CNC Electric Products: Brand products', 34, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('crimping-tools', 'Crimping Tools', 'crimping-tools', 'Crimping Tools products', 35, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('dc-mts', 'DC MTS', 'dc-mts', 'DC MTS products', 36, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('dc-to-ac-inverters', 'DC to AC Inverters', 'dc-to-ac-inverters', 'DC to AC Inverters products', 37, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('dec-sale', 'Dec Sale', 'dec-sale', 'Dec Sale products', 38, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('dec-sale-trimmers-shavers', 'Dec Sale Trimmers & Shavers', 'dec-sale-trimmers-shavers', 'Dec Sale Trimmers & Shavers products', 39, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('clamp-meters', 'Digital Clamp Meters', 'clamp-meters', 'Digital Clamp Meters products', 40, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('dingling', 'Dingling', 'dingling', 'Dingling products', 41, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('distribution-box', 'Distribution Box', 'distribution-box', 'Distribution Box products', 42, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('door-bell-phone', 'Door Bell & Phone', 'door-bell-phone', 'Door Bell & Phone products', 43, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('door-phone', 'Door Phone', 'door-phone', 'Door Phone products', 44, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('drills', 'Drills', 'drills', 'Drills products', 45, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('dry-batteries', 'Dry Batteries', 'dry-batteries', 'Dry Batteries products', 46, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('dry-iron', 'Dry Iron', 'dry-iron', 'Dry Iron products', 47, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('ecoflow-brand', 'EcoFlow : Brand', 'ecoflow-brand', 'EcoFlow : Brand products', 48, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('egg-beater', 'Egg Beater', 'egg-beater', 'Egg Beater products', 49, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('air-fryer-1', 'Electric Geyser', 'air-fryer-1', 'Electric Geyser products', 50, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('electric-kettle', 'Electric Kettle', 'electric-kettle', 'Electric Kettle products', 51, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('electric-stoves', 'Electric Stoves', 'electric-stoves', 'Electric Stoves products', 52, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('electric-stoves-1', 'Electric Stoves', 'electric-stoves-1', 'Electric Stoves products', 53, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('electric-tools-and-testers', 'Electric Tools and Testers', 'electric-tools-and-testers', 'Electric Tools and Testers products', 54, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('power-switches-controllers-1', 'Electronics & Accessories', 'power-switches-controllers-1', 'Electronics & Accessories products', 55, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('ev-charger', 'EV Charger', 'ev-charger', 'EV Charger products', 56, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('executive-table', 'Executive Table', 'executive-table', 'Executive Table products', 57, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('extension-boards', 'Extension Boards', 'extension-boards', 'Extension Boards products', 58, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('fan-heater', 'Fan Heater', 'fan-heater', 'Fan Heater products', 59, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('fans', 'Fans', 'fans', 'Fans products', 60, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('fbt', 'FBT', 'fbt', 'FBT products', 61, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('featured-products', 'Featured Products', 'featured-products', 'Featured Products products', 62, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('fire-safety', 'Fire Safety', 'fire-safety', 'Fire Safety products', 63, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('frying-pan', 'Frying Pan', 'frying-pan', 'Frying Pan products', 64, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('fuses', 'Fuses', 'fuses', 'Fuses products', 65, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('gada', 'GA&DA : Brand', 'gada', 'GA&DA : Brand products', 66, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('gardening-tools', 'Gardening Tools', 'gardening-tools', 'Gardening Tools products', 67, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('gas-geyser', 'Garment Steamer', 'gas-geyser', 'Garment Steamer products', 68, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('g-n-e', 'GNE', 'g-n-e', 'GNE products', 69, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('goodwe', 'GoodWe : Brand', 'goodwe', 'GoodWe : Brand products', 70, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('goodwe-es-uniq-series', 'Goodwe ES Uniq Series', 'goodwe-es-uniq-series', 'Goodwe ES Uniq Series products', 71, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('green-energy', 'Green Energy : Brand', 'green-energy', 'Green Energy : Brand products', 72, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('grooming-kits', 'Grooming Kits', 'grooming-kits', 'Grooming Kits products', 73, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('grounding-resistance-tester', 'Grounding Resistance Tester', 'grounding-resistance-tester', 'Grounding Resistance Tester products', 74, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('hand-blenders', 'Hand Blenders', 'hand-blenders', 'Hand Blenders products', 75, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('hand-plier', 'Hand Plier', 'hand-plier', 'Hand Plier products', 76, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('health-and-beauty', 'Health and Beauty', 'health-and-beauty', 'Health and Beauty products', 77, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('heater', 'Heater', 'heater', 'Heater products', 78, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('heating-cooling', 'Heating & Cooling', 'heating-cooling', 'Heating & Cooling products', 79, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('brand-hikevison', 'Hikvision : Brand', 'brand-hikevison', 'Hikvision : Brand products', 80, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('hisel', 'Hisel : Brand', 'hisel', 'Hisel : Brand products', 81, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('hisel-auxsol-series', 'Hisel Auxsol Series', 'hisel-auxsol-series', 'Hisel Auxsol Series products', 82, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('home-and-life-style', 'Home and Life Style', 'home-and-life-style', 'Home and Life Style products', 83, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('home-appliances', 'Home appliances', 'home-appliances', 'Home appliances products', 84, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('hot-deals', 'Hot Deals', 'hot-deals', 'Hot Deals products', 86, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('hybrid-solar-inverter', 'Hybrid Solar Inverter', 'hybrid-solar-inverter', 'Hybrid Solar Inverter products', 87, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('imou-brand', 'IMOU : Brand', 'imou-brand', 'IMOU : Brand products', 88, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('inverex-batteries', 'Inverex Batteries', 'inverex-batteries', 'Inverex Batteries products', 89, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('inverex-inv-batteries', 'Inverex INV Batteries', 'inverex-inv-batteries', 'Inverex INV Batteries products', 90, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('inverex-nitrox', 'Inverex Nitrox', 'inverex-nitrox', 'Inverex Nitrox products', 91, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('inverex-solar-energy-brand', 'Inverex Solar Energy: Brand', 'inverex-solar-energy-brand', 'Inverex Solar Energy: Brand products', 92, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('inverter-accessories', 'Inverter Accessories', 'inverter-accessories', 'Inverter Accessories products', 93, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('invt-brand', 'INVT : Brand', 'invt-brand', 'INVT : Brand products', 94, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('ip65-inverters', 'IP65 Inverters', 'ip65-inverters', 'IP65 Inverters products', 95, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('iron-garments-care', 'Iron & Garments Care', 'iron-garments-care', 'Iron & Garments Care products', 96, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('jolta-brand', 'Jolta : Brand', 'jolta-brand', 'Jolta : Brand products', 97, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('juicer-and-food-factory', 'Juicer and Food Factory', 'juicer-and-food-factory', 'Juicer and Food Factory products', 98, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('jvco-brand', 'JVCO : Brand', 'jvco-brand', 'JVCO : Brand products', 99, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('kael-brand', 'KAEL : BRAND', 'kael-brand', 'KAEL : BRAND products', 100, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('kemei-electric-brands', 'Kemei Electric: Brands', 'kemei-electric-brands', 'Kemei Electric: Brands products', 101, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('kettle', 'Kettle', 'kettle', 'Kettle products', 102, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('kitchen-appliances', 'Kitchen Appliances', 'kitchen-appliances', 'Kitchen Appliances products', 103, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('knox-hybrid-inverters', 'Knox Hybrid Inverters', 'knox-hybrid-inverters', 'Knox Hybrid Inverters products', 104, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('knox-inverters-brand', 'Knox Inverters : Brand', 'knox-inverters-brand', 'Knox Inverters : Brand products', 105, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('knox-lithium-batteries', 'Knox Lithium Batteries', 'knox-lithium-batteries', 'Knox Lithium Batteries products', 106, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('kripal-brand', 'Kripal : Brand', 'kripal-brand', 'Kripal : Brand products', 107, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('lightning-accessories', 'Lightning & Accessories', 'lightning-accessories', 'Lightning & Accessories products', 108, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('lithium-battery', 'Lithium Batteries', 'lithium-battery', 'Lithium Batteries products', 109, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('luminey', 'Luminey', 'luminey', 'Luminey products', 110, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('maxpower-brand', 'MaxPower : Brand', 'maxpower-brand', 'MaxPower : Brand products', 111, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('mens-trimmers-shavers', 'Men''s Trimmers & Shavers', 'mens-trimmers-shavers', 'Men''s Trimmers & Shavers products', 112, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('microwave-oven', 'Microwave Oven', 'microwave-oven', 'Microwave Oven products', 113, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('mora-electric-products-brands', 'Mora Electric Products: Brand', 'mora-electric-products-brands', 'Mora Electric Products: Brand products', 114, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('mosquito-killer', 'Mosquito killer', 'mosquito-killer', 'Mosquito killer products', 115, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('mppt-solar-charge-controller', 'MPPT Solar Charge Controller', 'mppt-solar-charge-controller', 'MPPT Solar Charge Controller products', 116, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('n-tech', 'N-Tech', 'n-tech', 'N-Tech products', 117, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('nuts-bolts', 'Nuts & Bolts', 'nuts-bolts', 'Nuts & Bolts products', 118, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('off-grid-solar-inverter', 'Off Grid Solar Inverter', 'off-grid-solar-inverter', 'Off Grid Solar Inverter products', 119, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('office-accessories', 'Office Accessories', 'office-accessories', 'Office Accessories products', 120, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('on-grid-solar-inverters', 'On-Grid Solar Inverters', 'on-grid-solar-inverters', 'On-Grid Solar Inverters products', 121, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('panasonic-electric-brand', 'Panasonic electric: Brand', 'panasonic-electric-brand', 'Panasonic electric: Brand products', 122, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('pixel-smart-gps-locator', 'Pixel Smart GPS Locator', 'pixel-smart-gps-locator', 'Pixel Smart GPS Locator products', 123, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('portable-lights', 'Portable Lights', 'portable-lights', 'Portable Lights products', 124, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('power-switches-controllers', 'Power Switches & Controllers', 'power-switches-controllers', 'Power Switches & Controllers products', 125, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('premium-energy-solutions', 'Premium Energy Solutions', 'premium-energy-solutions', 'Premium Energy Solutions products', 126, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('reliable-electric', 'Pressure Washers', 'reliable-electric', 'Pressure Washers products', 127, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('primax-foton-series', 'Primax Foton Series', 'primax-foton-series', 'Primax Foton Series products', 128, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('primax-galaxy-series', 'PRIMAX GALAXY Series', 'primax-galaxy-series', 'PRIMAX GALAXY Series products', 129, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('primax-nexa-series', 'PRIMAX NEXA Series', 'primax-nexa-series', 'PRIMAX NEXA Series products', 130, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('primax-solar-energy-brand', 'Primax Solar Energy: Brand', 'primax-solar-energy-brand', 'Primax Solar Energy: Brand products', 131, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('ramadan-sale-up-to-30-off-on-cnc-mora-tomzn-products', 'Ramadan Sale – Up to 30% Off on CNC, MORA & Tomzn Products', 'ramadan-sale-up-to-30-off-on-cnc-mora-tomzn-products', 'Ramadan Sale – Up to 30% Off on CNC, MORA & Tomzn Products products', 132, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('reception-table', 'Reception Table', 'reception-table', 'Reception Table products', 133, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('reliable-electric-brand', 'Reliable Electric : Brand', 'reliable-electric-brand', 'Reliable Electric : Brand products', 134, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('ev-chargers', 'Reliable EV Chargers', 'ev-chargers', 'Reliable EV Chargers products', 135, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('reliable-track-socket', 'Reliable Track Socket', 'reliable-track-socket', 'Reliable Track Socket products', 136, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('remington', 'REMINGTON', 'remington', 'REMINGTON products', 137, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('salat-panels', 'Salat Panels', 'salat-panels', 'Salat Panels products', 138, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('sandwich-maker', 'Sandwich Maker', 'sandwich-maker', 'Sandwich Maker products', 139, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('scissors', 'Scissors', 'scissors', 'Scissors products', 140, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('simtek-electric-products-brands', 'Simtek Electric Products: Brands', 'simtek-electric-products-brands', 'Simtek Electric Products: Brands products', 141, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('sinko-mppt-charge-controller', 'Sinko', 'sinko-mppt-charge-controller', 'Sinko products', 142, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('smart-wi-fi-automation', 'Smart Wi-Fi Automation', 'smart-wi-fi-automation', 'Smart Wi-Fi Automation products', 143, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('smart-wifi-wall-socket-panel', 'Smart WiFi Wall Socket & Panel', 'smart-wifi-wall-socket-panel', 'Smart WiFi Wall Socket & Panel products', 144, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('sogo-electric-stoves-smart-cooking-solutions', 'Sogo Electric Stoves – Smart Cooking Solutions', 'sogo-electric-stoves-smart-cooking-solutions', 'Sogo Electric Stoves – Smart Cooking Solutions products', 145, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('solar-accessories-1', 'Solar Accessories', 'solar-accessories-1', 'Solar Accessories products', 146, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('solar-accessories', 'Solar Accessories - Home', 'solar-accessories', 'Solar Accessories - Home products', 147, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('solar-charge-controllers', 'Solar Charge Controllers', 'solar-charge-controllers', 'Solar Charge Controllers products', 148, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('solar-cleaning-brush', 'Solar Cleaning Brush', 'solar-cleaning-brush', 'Solar Cleaning Brush products', 149, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('solar-inverter-2-5-10kw', 'Solar Inverter 2.5-10KW', 'solar-inverter-2-5-10kw', 'Solar Inverter 2.5-10KW products', 150, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('solar-inverters', 'Solar Inverters', 'solar-inverters', 'Solar Inverters products', 151, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('solar-inverters-ups', 'Solar Inverters / UPS', 'solar-inverters-ups', 'Solar Inverters / UPS products', 152, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('solar-structure', 'Solar Structure', 'solar-structure', 'Solar Structure products', 153, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('solarmax-brand', 'SolarMax : Brand', 'solarmax-brand', 'SolarMax : Brand products', 154, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('solis-brand', 'Solis : Brand', 'solis-brand', 'Solis : Brand products', 155, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('spds', 'SPDs', 'spds', 'SPDs products', 156, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('mora-special-discount', 'Special Discount', 'mora-special-discount', 'Special Discount products', 157, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('steam-iron', 'Steam Iron', 'steam-iron', 'Steam Iron products', 158, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('sunx-brand', 'SunX : Brand', 'sunx-brand', 'SunX : Brand products', 159, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('tense-digital-multimeter', 'Tense Digital Multimeter', 'tense-digital-multimeter', 'Tense Digital Multimeter products', 160, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('testers-instrument', 'Testers &  Instrument', 'testers-instrument', 'Testers &  Instrument products', 161, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('thimbles', 'Thimbles', 'thimbles', 'Thimbles products', 162, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('tiger', 'Tiger : Brand', 'tiger', 'Tiger : Brand products', 163, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('tomzn-electricc-products-brand', 'Tomzn Electric Products: Brand', 'tomzn-electricc-products-brand', 'Tomzn Electric Products: Brand products', 164, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('electric-tools-and-accessories', 'Tools and Hardware', 'electric-tools-and-accessories', 'Tools and Hardware products', 165, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('total-brand', 'TOTAL : Brand', 'total-brand', 'TOTAL : Brand products', 166, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('trending-now', 'Trending Now', 'trending-now', 'Trending Now products', 167, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('u-bolt-clamp', 'U Bolt Clamp', 'u-bolt-clamp', 'U Bolt Clamp products', 168, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('ups', 'UPS', 'ups', 'UPS products', 169, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('vfd', 'VFD', 'vfd', 'VFD products', 170, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('va-protectors', 'Voltage Protectors', 'va-protectors', 'Voltage Protectors products', 171, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('wall-mount-bracket', 'Wall Mount Bracket', 'wall-mount-bracket', 'Wall Mount Bracket products', 172, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('water-geysers', 'Water Geysers', 'water-geysers', 'Water Geysers products', 173, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('water-heating-taps', 'Water Heating Taps', 'water-heating-taps', 'Water Heating Taps products', 174, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('wi-fi-breakers', 'Wi Fi Breakers', 'wi-fi-breakers', 'Wi Fi Breakers products', 175, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('winter-collection', 'Winter Collection', 'winter-collection', 'Winter Collection products', 176, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('winter-sale-heater-stoves', 'Winter Sale Heater & Stoves', 'winter-sale-heater-stoves', 'Winter Sale Heater & Stoves products', 177, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('working-table', 'Working Table', 'working-table', 'Working Table products', 178, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('zero-price-check', 'Zero Price Check', 'zero-price-check', 'Zero Price Check products', 179, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
INSERT INTO public.categories (id, name, slug, subtitle, sort_order, is_active, created_at)
VALUES ('general-products', 'General Products', 'general-products', 'Solar and energy products', 179, true, NOW())
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle;
COMMIT;
