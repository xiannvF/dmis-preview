ALTER TABLE Donor
    ADD COLUMN Has_Children BOOLEAN NOT NULL DEFAULT FALSE AFTER Spouse_Donor_ID;

CREATE TABLE Staff_Supplier_Work (
    Staff_ID INT NOT NULL,
    Supplier_ID INT NOT NULL,
    PRIMARY KEY (Staff_ID, Supplier_ID),
    CONSTRAINT fk_staff_supplier_work_staff FOREIGN KEY (Staff_ID) REFERENCES Staff(Staff_ID) ON DELETE CASCADE,
    CONSTRAINT fk_staff_supplier_work_supplier FOREIGN KEY (Supplier_ID) REFERENCES Supplier(Supplier_ID) ON DELETE CASCADE
);

UPDATE Donor SET Has_Children = TRUE WHERE Donor_ID IN (1, 2, 5, 6, 13, 14, 19, 20, 23, 24, 27, 28);

UPDATE Staff
SET Staff_Type = 'Employee'
WHERE Staff_ID IN (1, 3, 5, 6, 9, 10, 11, 13, 15, 17, 19, 21, 23, 25, 27, 29, 31, 32);

UPDATE Staff
SET Staff_Type = 'Volunteer'
WHERE Staff_ID IN (2, 4, 7, 8, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 33, 34);

INSERT INTO Staff_Supplier_Work (Staff_ID, Supplier_ID) VALUES
(2, 13),
(4, 14),
(7, 16),
(8, 18),
(12, 12),
(14, 13),
(16, 15),
(18, 17),
(20, 20),
(22, 21),
(24, 24),
(26, 26),
(28, 28),
(30, 30),
(33, 29),
(34, 22);
