-- Insert gift records referencing storybook
USE dmis;

-- Insert gift records with correct Inventory_ID
INSERT INTO Gift (Inventory_ID, Donor_ID, Gift_Date) VALUES
(5, 1, '2024-01-01'),
(5, 1, '2024-02-01'),
(5, 2, '2024-03-01');

-- Verify the changes
SELECT * FROM Gift;