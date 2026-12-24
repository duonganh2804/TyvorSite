-- Extend quotes table to support detailed Product Quotes & Project / ODM-OEM Quotes
ALTER TABLE quotes ADD COLUMN quote_type TEXT NOT NULL DEFAULT 'product';
ALTER TABLE quotes ADD COLUMN customer_type TEXT NOT NULL DEFAULT '';
ALTER TABLE quotes ADD COLUMN project_scope TEXT NOT NULL DEFAULT '';
ALTER TABLE quotes ADD COLUMN quantity_tier TEXT NOT NULL DEFAULT '';
ALTER TABLE quotes ADD COLUMN timeline TEXT NOT NULL DEFAULT '';
ALTER TABLE quotes ADD COLUMN budget_range TEXT NOT NULL DEFAULT '';
