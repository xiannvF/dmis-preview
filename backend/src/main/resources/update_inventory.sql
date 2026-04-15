-- Update inventory table to only contain storybook
USE dmis;

-- Delete existing gift records first (foreign key constraint)
DELETE FROM Gift;

-- Delete existing inventory items
DELETE FROM Inventory;

-- Insert only storybook inventory item
INSERT INTO Inventory (Supplier_ID, Item_Name, Quantity_In_Stock, Unit_Value) VALUES
(1, 'storybook', 100, 20.00);

-- Insert gift records referencing storybook
INSERT INTO Gift (Inventory_ID, Donor_ID, Gift_Date) VALUES
(1, 1, '2024-01-01'),
(1, 1, '2024-02-01'),
(1, 2, '2024-03-01');

-- Verify the changes
SELECT * FROM Inventory;
SELECT * FROM Gift;