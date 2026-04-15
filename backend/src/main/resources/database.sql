CREATE DATABASE IF NOT EXISTS dmis CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE dmis;

SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS Tax_Receipt;
DROP TABLE IF EXISTS Payable;
DROP TABLE IF EXISTS Event_Staff;
DROP TABLE IF EXISTS Feedback;
DROP TABLE IF EXISTS Gift;
DROP TABLE IF EXISTS Receivable;
DROP TABLE IF EXISTS Inventory;
DROP TABLE IF EXISTS Event;
DROP TABLE IF EXISTS Staff_Supplier_Work;
DROP TABLE IF EXISTS Staff;
DROP TABLE IF EXISTS Supplier;
DROP TABLE IF EXISTS Donor;
SET FOREIGN_KEY_CHECKS = 1;

CREATE TABLE Donor (
    Donor_ID INT PRIMARY KEY AUTO_INCREMENT,
    First_Name VARCHAR(50) NOT NULL,
    Last_Name VARCHAR(50) NOT NULL,
    Married BOOLEAN NOT NULL DEFAULT FALSE,
    Spouse_Donor_ID INT NULL,
    Has_Children BOOLEAN NOT NULL DEFAULT FALSE,
    Birth_date DATE,
    Country VARCHAR(50),
    Location VARCHAR(100),
    City VARCHAR(50),
    Gender VARCHAR(10),
    Phone_number VARCHAR(20),
    Email VARCHAR(100) UNIQUE NOT NULL,
    FOREIGN KEY (Spouse_Donor_ID) REFERENCES Donor(Donor_ID) ON DELETE SET NULL
);

CREATE TABLE Supplier (
    Supplier_ID INT PRIMARY KEY AUTO_INCREMENT,
    Donor_ID INT NULL,
    Supplier_Name VARCHAR(100) NOT NULL,
    Phone_Number VARCHAR(20),
    Email VARCHAR(100),
    Country VARCHAR(50),
    Location VARCHAR(100),
    City VARCHAR(50),
    FOREIGN KEY (Donor_ID) REFERENCES Donor(Donor_ID)
);

CREATE TABLE Inventory (
    Inventory_ID INT PRIMARY KEY AUTO_INCREMENT,
    Supplier_ID INT,
    Item_Name VARCHAR(100) NOT NULL,
    Quantity_In_Stock INT DEFAULT 0,
    Unit_Value DECIMAL(10,2) DEFAULT 0.00,
    FOREIGN KEY (Supplier_ID) REFERENCES Supplier(Supplier_ID)
);

CREATE TABLE Gift (
    Gift_ID INT PRIMARY KEY AUTO_INCREMENT,
    Inventory_ID INT,
    Donor_ID INT,
    Gift_Date DATE NOT NULL,
    FOREIGN KEY (Inventory_ID) REFERENCES Inventory(Inventory_ID),
    FOREIGN KEY (Donor_ID) REFERENCES Donor(Donor_ID)
);

CREATE TABLE Feedback (
    Feedback_ID INT PRIMARY KEY AUTO_INCREMENT,
    Donor_ID INT,
    Feedback_Date DATE NOT NULL,
    Feedback_Content TEXT,
    FOREIGN KEY (Donor_ID) REFERENCES Donor(Donor_ID)
);

CREATE TABLE Receivable (
    Receivable_ID INT PRIMARY KEY AUTO_INCREMENT,
    Donor_ID INT,
    Amount_Due DECIMAL(10,2) NOT NULL,
    Due_Date DATE NOT NULL,
    Receivable_Type VARCHAR(50),
    FOREIGN KEY (Donor_ID) REFERENCES Donor(Donor_ID)
);

CREATE TABLE Tax_Receipt (
    Receipt_ID INT PRIMARY KEY AUTO_INCREMENT,
    Receivable_ID INT,
    Issue_Date DATE NOT NULL,
    FOREIGN KEY (Receivable_ID) REFERENCES Receivable(Receivable_ID)
);

CREATE TABLE Staff (
    Staff_ID INT PRIMARY KEY AUTO_INCREMENT,
    Donor_ID INT NULL,
    First_Name VARCHAR(50) NOT NULL,
    Last_Name VARCHAR(50) NOT NULL,
    Country VARCHAR(50),
    Location VARCHAR(100),
    City VARCHAR(50),
    Schedule VARCHAR(100),
    Phone_Number VARCHAR(20),
    Email VARCHAR(100) UNIQUE NOT NULL,
    Staff_Type VARCHAR(50),
    Role VARCHAR(50),
    Birth_date DATE,
    Gender VARCHAR(10),
    FOREIGN KEY (Donor_ID) REFERENCES Donor(Donor_ID)
);

CREATE TABLE Staff_Supplier_Work (
    Staff_ID INT NOT NULL,
    Supplier_ID INT NOT NULL,
    PRIMARY KEY (Staff_ID, Supplier_ID),
    FOREIGN KEY (Staff_ID) REFERENCES Staff(Staff_ID) ON DELETE CASCADE,
    FOREIGN KEY (Supplier_ID) REFERENCES Supplier(Supplier_ID) ON DELETE CASCADE
);

CREATE TABLE Event (
    Event_ID INT PRIMARY KEY AUTO_INCREMENT,
    Event_Name VARCHAR(100) NOT NULL,
    Date DATE NOT NULL,
    Country VARCHAR(50),
    Location VARCHAR(100),
    City VARCHAR(50)
);

CREATE TABLE Event_Staff (
    Event_ID INT,
    Staff_ID INT,
    Role VARCHAR(50),
    Hours INT,
    PRIMARY KEY (Event_ID, Staff_ID),
    FOREIGN KEY (Event_ID) REFERENCES Event(Event_ID),
    FOREIGN KEY (Staff_ID) REFERENCES Staff(Staff_ID)
);

CREATE TABLE Payable (
    Payable_ID INT PRIMARY KEY AUTO_INCREMENT,
    Staff_ID INT,
    Supplier_ID INT,
    Amount_Due DECIMAL(10,2) NOT NULL,
    Due_Date DATE NOT NULL,
    Status VARCHAR(50),
    Date_Issued DATE NOT NULL,
    FOREIGN KEY (Staff_ID) REFERENCES Staff(Staff_ID),
    FOREIGN KEY (Supplier_ID) REFERENCES Supplier(Supplier_ID)
);

INSERT INTO Donor (First_Name, Last_Name, Married, Spouse_Donor_ID, Birth_date, Country, Location, City, Gender, Phone_number, Email) VALUES
('Aaron', 'Walker', TRUE, 2, '1981-01-14', 'USA', 'Manhattan Center', 'New York', 'Male', '1000000001', 'aaron.walker@dmis.org'),
('Bella', 'Young', TRUE, 1, '1984-02-18', 'USA', 'Brooklyn Hub', 'New York', 'Female', '1000000002', 'bella.young@dmis.org'),
('Caleb', 'Zimmer', FALSE, NULL, '1979-03-07', 'USA', 'Downtown Office', 'Chicago', 'Male', '1000000003', 'caleb.zimmer@dmis.org'),
('Diana', 'Adams', FALSE, NULL, '1990-04-25', 'USA', 'South Loop Center', 'Chicago', 'Female', '1000000004', 'diana.adams@dmis.org'),
('Ethan', 'Brooks', TRUE, 6, '1987-05-11', 'USA', 'Civic Plaza', 'Seattle', 'Male', '1000000005', 'ethan.brooks@dmis.org'),
('Fiona', 'Carter', TRUE, 5, '1992-06-19', 'USA', 'Lake Union Point', 'Seattle', 'Female', '1000000006', 'fiona.carter@dmis.org'),
('Gavin', 'Diaz', FALSE, NULL, '1985-07-23', 'USA', 'Harbor Block', 'Boston', 'Male', '1000000007', 'gavin.diaz@dmis.org'),
('Hannah', 'Evans', FALSE, NULL, '1978-08-30', 'USA', 'Back Bay Center', 'Boston', 'Female', '1000000008', 'hannah.evans@dmis.org'),
('Isaac', 'Foster', TRUE, 10, '1983-09-16', 'USA', 'Mission Bay', 'San Francisco', 'Male', '1000000009', 'isaac.foster@dmis.org'),
('Jade', 'Green', TRUE, 9, '1991-10-05', 'USA', 'Sunset Branch', 'San Francisco', 'Female', '1000000010', 'jade.green@dmis.org'),
('Kevin', 'Hall', FALSE, NULL, '1980-11-12', 'USA', 'Capitol Point', 'Washington', 'Male', '1000000011', 'kevin.hall@dmis.org'),
('Luna', 'Irwin', FALSE, NULL, '1988-12-01', 'USA', 'Georgetown House', 'Washington', 'Female', '1000000012', 'luna.irwin@dmis.org'),
('Mason', 'Jones', TRUE, 14, '1977-01-27', 'USA', 'Midtown Annex', 'Atlanta', 'Male', '1000000013', 'mason.jones@dmis.org'),
('Nora', 'King', TRUE, 13, '1993-02-14', 'USA', 'Peachtree Center', 'Atlanta', 'Female', '1000000014', 'nora.king@dmis.org'),
('Owen', 'Lewis', FALSE, NULL, '1986-03-10', 'USA', 'Museum District', 'Houston', 'Male', '1000000015', 'owen.lewis@dmis.org'),
('Paige', 'Moore', FALSE, NULL, '1989-04-09', 'USA', 'River Oaks Office', 'Houston', 'Female', '1000000016', 'paige.moore@dmis.org'),
('Quinn', 'Nelson', FALSE, NULL, '1982-05-22', 'USA', 'Arts Quarter', 'Denver', 'Male', '1000000017', 'quinn.nelson@dmis.org'),
('Ruby', 'Owens', FALSE, NULL, '1994-06-13', 'USA', 'Cherry Creek Hub', 'Denver', 'Female', '1000000018', 'ruby.owens@dmis.org'),
('Silas', 'Parker', TRUE, 20, '1981-07-08', 'USA', 'North Loop Center', 'Minneapolis', 'Male', '1000000019', 'silas.parker@dmis.org'),
('Tessa', 'Quinn', TRUE, 19, '1990-08-17', 'USA', 'Lakeside Campus', 'Minneapolis', 'Female', '1000000020', 'tessa.quinn@dmis.org'),
('Uri', 'Reed', FALSE, NULL, '1976-09-09', 'USA', 'East Side Hub', 'Austin', 'Male', '1000000021', 'uri.reed@dmis.org'),
('Vera', 'Stone', FALSE, NULL, '1987-10-29', 'USA', 'Domain Center', 'Austin', 'Female', '1000000022', 'vera.stone@dmis.org'),
('Wyatt', 'Turner', TRUE, 24, '1984-11-20', 'USA', 'Camelback Office', 'Phoenix', 'Male', '1000000023', 'wyatt.turner@dmis.org'),
('Xena', 'Underwood', TRUE, 23, '1992-12-24', 'USA', 'Desert Ridge', 'Phoenix', 'Female', '1000000024', 'xena.underwood@dmis.org'),
('Yara', 'Vasquez', FALSE, NULL, '1985-01-03', 'USA', 'Pearl District', 'Portland', 'Female', '1000000025', 'yara.vasquez@dmis.org'),
('Zane', 'White', FALSE, NULL, '1979-02-26', 'USA', 'Bridgeview Office', 'Portland', 'Male', '1000000026', 'zane.white@dmis.org'),
('Alicia', 'Xu', TRUE, 28, '1991-03-31', 'USA', 'River North', 'Nashville', 'Female', '1000000027', 'alicia.xu@dmis.org'),
('Brandon', 'York', TRUE, 27, '1983-04-20', 'USA', 'Music Row Center', 'Nashville', 'Male', '1000000028', 'brandon.york@dmis.org'),
('Celine', 'Zhou', FALSE, NULL, '1988-05-28', 'USA', 'Central Station', 'Philadelphia', 'Female', '1000000029', 'celine.zhou@dmis.org'),
('Derek', 'Bennett', FALSE, NULL, '1982-06-06', 'USA', 'Old City Hub', 'Philadelphia', 'Male', '1000000030', 'derek.bennett@dmis.org');

INSERT INTO Supplier (Donor_ID, Supplier_Name, Phone_Number, Email, Country, Location, City) VALUES
(1, 'North Harbor Foods', '2000000001', 'supplier01@dmis.org', 'USA', 'Warehouse District', 'New York'),
(2, 'Metro Health Supply', '2000000002', 'supplier02@dmis.org', 'USA', 'Downtown South', 'New York'),
(3, 'Great Lakes Packaging', '2000000003', 'supplier03@dmis.org', 'USA', 'Fulton Market', 'Chicago'),
(4, 'Sunrise Kitchen Source', '2000000004', 'supplier04@dmis.org', 'USA', 'River West', 'Chicago'),
(5, 'Cascade Community Goods', '2000000005', 'supplier05@dmis.org', 'USA', 'Pioneer Square', 'Seattle'),
(6, 'Evergreen Senior Care Supply', '2000000006', 'supplier06@dmis.org', 'USA', 'Ballard Center', 'Seattle'),
(7, 'Beacon Office Mart', '2000000007', 'supplier07@dmis.org', 'USA', 'Innovation Wharf', 'Boston'),
(8, 'Bay State Logistics', '2000000008', 'supplier08@dmis.org', 'USA', 'Seaport', 'Boston'),
(9, 'Pacific Assist Devices', '2000000009', 'supplier09@dmis.org', 'USA', 'SoMa Hub', 'San Francisco'),
(10, 'Golden Bridge Catering', '2000000010', 'supplier10@dmis.org', 'USA', 'Mission District', 'San Francisco'),
(NULL, 'Capital Paper Works', '2000000011', 'supplier11@dmis.org', 'USA', 'Civic North', 'Washington'),
(NULL, 'Potomac Furniture Group', '2000000012', 'supplier12@dmis.org', 'USA', 'Georgetown Dock', 'Washington'),
(NULL, 'Peachtree Event Rentals', '2000000013', 'supplier13@dmis.org', 'USA', 'Buckhead Square', 'Atlanta'),
(NULL, 'Southern Fresh Produce', '2000000014', 'supplier14@dmis.org', 'USA', 'Midtown East', 'Atlanta'),
(NULL, 'Bayou Wellness Goods', '2000000015', 'supplier15@dmis.org', 'USA', 'Medical Center', 'Houston'),
(NULL, 'Lone Star Cleaning Co', '2000000016', 'supplier16@dmis.org', 'USA', 'Westchase', 'Houston'),
(NULL, 'Rocky Mountain Foods', '2000000017', 'supplier17@dmis.org', 'USA', 'Civic Center', 'Denver'),
(NULL, 'Mile High Transport', '2000000018', 'supplier18@dmis.org', 'USA', 'Union Station', 'Denver'),
(NULL, 'North Star Stationery', '2000000019', 'supplier19@dmis.org', 'USA', 'Warehouse North', 'Minneapolis'),
(NULL, 'Twin City Medical Supply', '2000000020', 'supplier20@dmis.org', 'USA', 'Lake Street', 'Minneapolis'),
(NULL, 'Hill Country Produce', '2000000021', 'supplier21@dmis.org', 'USA', 'South Congress', 'Austin'),
(NULL, 'Central Texas Catering', '2000000022', 'supplier22@dmis.org', 'USA', 'Riverside', 'Austin'),
(NULL, 'Desert Community Goods', '2000000023', 'supplier23@dmis.org', 'USA', 'Arcadia', 'Phoenix'),
(NULL, 'Valley Aid Equipment', '2000000024', 'supplier24@dmis.org', 'USA', 'Tempe Border', 'Phoenix'),
(NULL, 'Rose City Kitchen Supply', '2000000025', 'supplier25@dmis.org', 'USA', 'Pearl District', 'Portland'),
(NULL, 'Bridgeway Packaging', '2000000026', 'supplier26@dmis.org', 'USA', 'Eastside Yard', 'Portland'),
(NULL, 'Music City Office Depot', '2000000027', 'supplier27@dmis.org', 'USA', 'The Gulch', 'Nashville'),
(NULL, 'Volunteer State Foods', '2000000028', 'supplier28@dmis.org', 'USA', 'Germantown', 'Nashville'),
(NULL, 'Liberty Assist Tech', '2000000029', 'supplier29@dmis.org', 'USA', 'University City', 'Philadelphia'),
(NULL, 'Old City Event Supply', '2000000030', 'supplier30@dmis.org', 'USA', 'Waterfront', 'Philadelphia');

INSERT INTO Staff (Donor_ID, First_Name, Last_Name, Country, Location, City, Schedule, Phone_Number, Email, Staff_Type, Role, Birth_date, Gender) VALUES
(11, 'Mia', 'Anderson', 'USA', 'Manhattan Center', 'New York', 'Mon-Fri 09:00-17:00', '3000000001', 'staff01@dmis.org', 'Full-time', 'Program Manager', '1986-02-11', 'Female'),
(12, 'Noah', 'Baker', 'USA', 'Brooklyn Hub', 'New York', 'Tue-Sat 10:00-18:00', '3000000002', 'staff02@dmis.org', 'Part-time', 'Volunteer Coordinator', '1989-03-19', 'Male'),
(13, 'Olivia', 'Clark', 'USA', 'Downtown Office', 'Chicago', 'Mon-Fri 08:30-16:30', '3000000003', 'staff03@dmis.org', 'Full-time', 'Finance Officer', '1984-04-21', 'Female'),
(14, 'Parker', 'Davis', 'USA', 'South Loop Center', 'Chicago', 'Wed-Sun 11:00-19:00', '3000000004', 'staff04@dmis.org', 'Part-time', 'Outreach Lead', '1991-05-09', 'Male'),
(15, 'Queenie', 'Edwards', 'USA', 'Civic Plaza', 'Seattle', 'Mon-Fri 09:00-17:00', '3000000005', 'staff05@dmis.org', 'Full-time', 'Case Specialist', '1988-06-14', 'Female'),
(16, 'Ryan', 'Flores', 'USA', 'Lake Union Point', 'Seattle', 'Tue-Sat 09:30-17:30', '3000000006', 'staff06@dmis.org', 'Full-time', 'Operations Analyst', '1985-07-18', 'Male'),
(17, 'Sophie', 'Garcia', 'USA', 'Harbor Block', 'Boston', 'Mon-Fri 08:00-16:00', '3000000007', 'staff07@dmis.org', 'Part-time', 'Event Planner', '1992-08-03', 'Female'),
(18, 'Theo', 'Hughes', 'USA', 'Back Bay Center', 'Boston', 'Thu-Mon 12:00-20:00', '3000000008', 'staff08@dmis.org', 'Part-time', 'Community Liaison', '1990-09-26', 'Male'),
(19, 'Uma', 'Ingram', 'USA', 'Mission Bay', 'San Francisco', 'Mon-Fri 09:00-17:00', '3000000009', 'staff09@dmis.org', 'Full-time', 'Data Officer', '1987-10-12', 'Female'),
(20, 'Victor', 'James', 'USA', 'Sunset Branch', 'San Francisco', 'Tue-Sat 10:00-18:00', '3000000010', 'staff10@dmis.org', 'Full-time', 'Senior Manager', '1983-11-07', 'Male'),
(NULL, 'Wendy', 'Knight', 'USA', 'Capitol Point', 'Washington', 'Mon-Fri 09:00-17:00', '3000000011', 'staff11@dmis.org', 'Full-time', 'HR Specialist', '1989-12-10', 'Female'),
(NULL, 'Xavier', 'Lopez', 'USA', 'Georgetown House', 'Washington', 'Tue-Sat 09:00-17:00', '3000000012', 'staff12@dmis.org', 'Part-time', 'Admin Assistant', '1993-01-05', 'Male'),
(NULL, 'Yvonne', 'Mitchell', 'USA', 'Midtown Annex', 'Atlanta', 'Mon-Fri 08:00-16:00', '3000000013', 'staff13@dmis.org', 'Full-time', 'Program Lead', '1986-02-27', 'Female'),
(NULL, 'Zach', 'Nguyen', 'USA', 'Peachtree Center', 'Atlanta', 'Wed-Sun 10:00-18:00', '3000000014', 'staff14@dmis.org', 'Part-time', 'Field Coordinator', '1991-03-23', 'Male'),
(NULL, 'Abby', 'Ortiz', 'USA', 'Museum District', 'Houston', 'Mon-Fri 09:30-17:30', '3000000015', 'staff15@dmis.org', 'Full-time', 'Donor Relations', '1988-04-30', 'Female'),
(NULL, 'Blake', 'Perez', 'USA', 'River Oaks Office', 'Houston', 'Tue-Sat 11:00-19:00', '3000000016', 'staff16@dmis.org', 'Part-time', 'Warehouse Clerk', '1984-05-17', 'Male'),
(NULL, 'Cara', 'Roberts', 'USA', 'Arts Quarter', 'Denver', 'Mon-Fri 08:30-16:30', '3000000017', 'staff17@dmis.org', 'Full-time', 'Accountant', '1990-06-09', 'Female'),
(NULL, 'Dylan', 'Sanchez', 'USA', 'Cherry Creek Hub', 'Denver', 'Thu-Mon 12:00-20:00', '3000000018', 'staff18@dmis.org', 'Part-time', 'Site Supervisor', '1987-07-11', 'Male'),
(NULL, 'Ella', 'Thomas', 'USA', 'North Loop Center', 'Minneapolis', 'Mon-Fri 09:00-17:00', '3000000019', 'staff19@dmis.org', 'Full-time', 'Health Advisor', '1985-08-29', 'Female'),
(NULL, 'Finn', 'Usher', 'USA', 'Lakeside Campus', 'Minneapolis', 'Tue-Sat 09:00-17:00', '3000000020', 'staff20@dmis.org', 'Part-time', 'Support Worker', '1992-09-02', 'Male'),
(NULL, 'Grace', 'Valdez', 'USA', 'East Side Hub', 'Austin', 'Mon-Fri 08:00-16:00', '3000000021', 'staff21@dmis.org', 'Full-time', 'Clinic Coordinator', '1988-10-18', 'Female'),
(NULL, 'Henry', 'Ward', 'USA', 'Domain Center', 'Austin', 'Wed-Sun 10:00-18:00', '3000000022', 'staff22@dmis.org', 'Part-time', 'Transport Lead', '1986-11-15', 'Male'),
(NULL, 'Ivy', 'Xiong', 'USA', 'Camelback Office', 'Phoenix', 'Mon-Fri 09:00-17:00', '3000000023', 'staff23@dmis.org', 'Full-time', 'Quality Officer', '1991-12-21', 'Female'),
(NULL, 'Jacob', 'Young', 'USA', 'Desert Ridge', 'Phoenix', 'Tue-Sat 10:00-18:00', '3000000024', 'staff24@dmis.org', 'Part-time', 'Event Assistant', '1989-01-29', 'Male'),
(NULL, 'Kara', 'Zimmerman', 'USA', 'Pearl District', 'Portland', 'Mon-Fri 08:30-16:30', '3000000025', 'staff25@dmis.org', 'Full-time', 'Procurement Officer', '1984-02-16', 'Female'),
(NULL, 'Leo', 'Allen', 'USA', 'Bridgeview Office', 'Portland', 'Thu-Mon 12:00-20:00', '3000000026', 'staff26@dmis.org', 'Part-time', 'Inventory Clerk', '1990-03-07', 'Male'),
(NULL, 'Maya', 'Brooks', 'USA', 'River North', 'Nashville', 'Mon-Fri 09:00-17:00', '3000000027', 'staff27@dmis.org', 'Full-time', 'Program Assistant', '1987-04-19', 'Female'),
(NULL, 'Nate', 'Cooper', 'USA', 'Music Row Center', 'Nashville', 'Tue-Sat 09:00-17:00', '3000000028', 'staff28@dmis.org', 'Part-time', 'Volunteer Support', '1993-05-25', 'Male'),
(NULL, 'Opal', 'Diaz', 'USA', 'Central Station', 'Philadelphia', 'Mon-Fri 08:00-16:00', '3000000029', 'staff29@dmis.org', 'Full-time', 'Records Manager', '1986-06-28', 'Female'),
(NULL, 'Preston', 'Ellis', 'USA', 'Old City Hub', 'Philadelphia', 'Wed-Sun 10:00-18:00', '3000000030', 'staff30@dmis.org', 'Part-time', 'Community Worker', '1988-07-13', 'Male');

INSERT INTO Event (Event_Name, Date, Country, Location, City) VALUES
('Winter Care Outreach', '2025-01-12', 'USA', 'Community Hall A', 'New York'),
('Healthy Living Fair', '2025-01-26', 'USA', 'Community Hall B', 'New York'),
('Neighborhood Meal Drive', '2025-02-08', 'USA', 'Lakeside Center', 'Chicago'),
('Senior Wellness Day', '2025-02-23', 'USA', 'South Campus', 'Chicago'),
('Spring Relief Program', '2025-03-09', 'USA', 'Harbor Pavilion', 'Seattle'),
('Medication Awareness Camp', '2025-03-24', 'USA', 'Volunteer Plaza', 'Seattle'),
('Nutrition Roadshow', '2025-04-06', 'USA', 'Back Bay Annex', 'Boston'),
('Community Care Summit', '2025-04-20', 'USA', 'Innovation Wharf', 'Boston'),
('Mobility Aid Expo', '2025-05-04', 'USA', 'Mission Bay Hall', 'San Francisco'),
('Family Support Workshop', '2025-05-18', 'USA', 'Sunset Hub', 'San Francisco'),
('Legal Help Session', '2025-06-01', 'USA', 'Capitol Center', 'Washington'),
('Volunteer Recognition Night', '2025-06-15', 'USA', 'Georgetown Venue', 'Washington'),
('Summer Food Support', '2025-06-29', 'USA', 'Peachtree Stage', 'Atlanta'),
('Caregiver Clinic', '2025-07-13', 'USA', 'Midtown Studio', 'Atlanta'),
('Heat Relief Delivery', '2025-07-27', 'USA', 'Bayou Hall', 'Houston'),
('Medical Access Workshop', '2025-08-10', 'USA', 'River Oaks Room', 'Houston'),
('Mountain Aid Forum', '2025-08-24', 'USA', 'Civic Center Hall', 'Denver'),
('Transportation Support Day', '2025-09-07', 'USA', 'Union Station Hub', 'Denver'),
('Community Listening Session', '2025-09-21', 'USA', 'North Loop House', 'Minneapolis'),
('Autumn Care Gala', '2025-10-05', 'USA', 'Lakefront Center', 'Minneapolis'),
('Benefit Concert', '2025-10-19', 'USA', 'East Side Stage', 'Austin'),
('Health Resource Pop-up', '2025-11-02', 'USA', 'Domain Atrium', 'Austin'),
('Desert Care Week', '2025-11-16', 'USA', 'Camelback Hall', 'Phoenix'),
('Holiday Delivery Prep', '2025-11-30', 'USA', 'Desert Ridge Wing', 'Phoenix'),
('Winter Shelter Drive', '2025-12-07', 'USA', 'Pearl Pavilion', 'Portland'),
('Nutrition Screening Camp', '2025-12-14', 'USA', 'Bridgeview Forum', 'Portland'),
('Music City Care Day', '2025-12-21', 'USA', 'River North Hall', 'Nashville'),
('Volunteer Bootcamp', '2025-12-28', 'USA', 'Music Row Hall', 'Nashville'),
('Neighborhood Grant Briefing', '2026-01-11', 'USA', 'Central Station Hall', 'Philadelphia'),
('Care Network Meetup', '2026-01-25', 'USA', 'Old City Hall', 'Philadelphia');

INSERT INTO Inventory (Supplier_ID, Item_Name, Quantity_In_Stock, Unit_Value) VALUES
(1, 'Nutrition Pack A', 160, 28.00),
(2, 'Wellness Kit B', 145, 34.50),
(3, 'Medical Gloves Carton', 220, 18.75),
(4, 'Mobility Cane', 90, 42.00),
(5, 'Emergency Blanket', 180, 16.20),
(6, 'Meal Voucher Booklet', 130, 24.00),
(7, 'Blood Pressure Monitor', 64, 58.90),
(8, 'Caregiver Handbook', 210, 11.50),
(9, 'Walking Frame', 35, 96.00),
(10, 'Hydration Package', 155, 21.80),
(11, 'Adult Diaper Bundle', 120, 33.40),
(12, 'Portable Chair', 70, 44.90),
(13, 'Cleaning Supply Box', 140, 27.60),
(14, 'Senior Snack Pack', 200, 13.80),
(15, 'First Aid Set', 82, 48.00),
(16, 'Volunteer T-Shirt', 175, 14.20),
(17, 'Hot Meal Coupon', 190, 19.00),
(18, 'Temperature Scanner', 58, 61.70),
(19, 'Office Paper Carton', 150, 10.40),
(20, 'Medical Mask Crate', 260, 12.90),
(21, 'Protein Drink Case', 112, 37.50),
(22, 'Community Banner Set', 48, 53.30),
(23, 'Cooling Towel Pack', 124, 17.60),
(24, 'Mobility Wheel Kit', 22, 108.00),
(25, 'Kitchen Utensil Set', 84, 29.90),
(26, 'Packaging Tape Box', 170, 9.60),
(27, 'Printer Toner Unit', 42, 72.00),
(28, 'Fresh Produce Basket', 96, 31.40),
(29, 'Hearing Aid Battery Box', 66, 46.80),
(30, 'Event Signage Kit', 38, 64.50);

INSERT INTO Gift (Inventory_ID, Donor_ID, Gift_Date) VALUES
(1, 1, '2025-01-03'),
(2, 2, '2025-01-10'),
(3, 3, '2025-01-17'),
(4, 4, '2025-01-24'),
(5, 5, '2025-02-01'),
(6, 6, '2025-02-08'),
(7, 7, '2025-02-15'),
(8, 8, '2025-02-22'),
(9, 9, '2025-03-01'),
(10, 10, '2025-03-08'),
(11, 11, '2025-03-15'),
(12, 12, '2025-03-22'),
(13, 13, '2025-03-29'),
(14, 14, '2025-04-05'),
(15, 15, '2025-04-12'),
(16, 16, '2025-04-19'),
(17, 17, '2025-04-26'),
(18, 18, '2025-05-03'),
(19, 19, '2025-05-10'),
(20, 20, '2025-05-17'),
(21, 21, '2025-05-24'),
(22, 22, '2025-05-31'),
(23, 23, '2025-06-07'),
(24, 24, '2025-06-14'),
(25, 25, '2025-06-21'),
(26, 26, '2025-06-28'),
(27, 27, '2025-07-05'),
(28, 28, '2025-07-12'),
(29, 29, '2025-07-19'),
(30, 30, '2025-07-26');

INSERT INTO Feedback (Donor_ID, Feedback_Date, Feedback_Content) VALUES
(1, '2025-01-05', 'Support team responded quickly and clearly.'),
(2, '2025-01-12', 'The donation workflow felt smooth and transparent.'),
(3, '2025-01-19', 'Would appreciate more event reminders by email.'),
(4, '2025-01-26', 'Staff were kind and well prepared.'),
(5, '2025-02-02', 'The impact summary after donating was helpful.'),
(6, '2025-02-09', 'Inventory donation handoff was efficient.'),
(7, '2025-02-16', 'Would like more options for recurring gifts.'),
(8, '2025-02-23', 'Volunteer coordination was impressive.'),
(9, '2025-03-02', 'Receipt delivery was timely and accurate.'),
(10, '2025-03-09', 'The event space signage could be clearer.'),
(11, '2025-03-16', 'Appreciated the detailed follow-up.'),
(12, '2025-03-23', 'Would enjoy more local impact stories.'),
(13, '2025-03-30', 'Program staff explained community needs well.'),
(14, '2025-04-06', 'Check-in line moved very fast.'),
(15, '2025-04-13', 'The donor dashboard is easy to understand.'),
(16, '2025-04-20', 'Communication was warm and respectful.'),
(17, '2025-04-27', 'It would help to see event parking notes earlier.'),
(18, '2025-05-04', 'The health program update was excellent.'),
(19, '2025-05-11', 'Donation acknowledgement felt personal.'),
(20, '2025-05-18', 'The team handled logistics very well.'),
(21, '2025-05-25', 'Would love more bilingual outreach content.'),
(22, '2025-06-01', 'The staff hotline was helpful.'),
(23, '2025-06-08', 'The reports made the mission feel concrete.'),
(24, '2025-06-15', 'Registration form was simple and fast.'),
(25, '2025-06-22', 'Community event photos were a nice touch.'),
(26, '2025-06-29', 'Please keep sharing monthly progress snapshots.'),
(27, '2025-07-06', 'Volunteer staff were very welcoming.'),
(28, '2025-07-13', 'Donation receipt arrived immediately.'),
(29, '2025-07-20', 'The pickup process for goods was organized.'),
(30, '2025-07-27', 'Overall experience was excellent.');

INSERT INTO Receivable (Donor_ID, Amount_Due, Due_Date, Receivable_Type) VALUES
(1, 600.00, '2025-01-31', 'Pledge'),
(2, 750.00, '2025-02-05', 'Donation'),
(3, 820.00, '2025-02-10', 'Pledge'),
(4, 950.00, '2025-02-15', 'Sponsorship'),
(5, 1100.00, '2025-02-20', 'Donation'),
(6, 1250.00, '2025-02-25', 'Pledge'),
(7, 980.00, '2025-03-02', 'Donation'),
(8, 1320.00, '2025-03-07', 'Grant Match'),
(9, 1480.00, '2025-03-12', 'Donation'),
(10, 1600.00, '2025-03-17', 'Pledge'),
(11, 870.00, '2025-03-22', 'Donation'),
(12, 940.00, '2025-03-27', 'Pledge'),
(13, 1210.00, '2025-04-01', 'Sponsorship'),
(14, 1360.00, '2025-04-06', 'Donation'),
(15, 1490.00, '2025-04-11', 'Grant Match'),
(16, 1580.00, '2025-04-16', 'Pledge'),
(17, 1660.00, '2025-04-21', 'Donation'),
(18, 1780.00, '2025-04-26', 'Pledge'),
(19, 890.00, '2025-05-01', 'Donation'),
(20, 1020.00, '2025-05-06', 'Pledge'),
(21, 1180.00, '2025-05-11', 'Sponsorship'),
(22, 1260.00, '2025-05-16', 'Donation'),
(23, 1410.00, '2025-05-21', 'Grant Match'),
(24, 1540.00, '2025-05-26', 'Pledge'),
(25, 1675.00, '2025-05-31', 'Donation'),
(26, 1750.00, '2025-06-05', 'Pledge'),
(27, 1890.00, '2025-06-10', 'Sponsorship'),
(28, 1980.00, '2025-06-15', 'Donation'),
(29, 2100.00, '2025-06-20', 'Grant Match'),
(30, 2250.00, '2025-06-25', 'Pledge');

INSERT INTO Tax_Receipt (Receivable_ID, Issue_Date) VALUES
(1, '2025-01-10'),
(2, '2025-01-17'),
(3, '2025-01-24'),
(4, '2025-01-31'),
(5, '2025-02-07'),
(6, '2025-02-14'),
(7, '2025-02-21'),
(8, '2025-02-28'),
(9, '2025-03-07'),
(10, '2025-03-14'),
(11, '2025-03-21'),
(12, '2025-03-28'),
(13, '2025-04-04'),
(14, '2025-04-11'),
(15, '2025-04-18'),
(16, '2025-04-25'),
(17, '2025-05-02'),
(18, '2025-05-09'),
(19, '2025-05-16'),
(20, '2025-05-23'),
(21, '2025-05-30'),
(22, '2025-06-06'),
(23, '2025-06-13'),
(24, '2025-06-20'),
(25, '2025-06-27'),
(26, '2025-07-04'),
(27, '2025-07-11'),
(28, '2025-07-18'),
(29, '2025-07-25'),
(30, '2025-08-01');

INSERT INTO Event_Staff (Event_ID, Staff_ID, Role, Hours) VALUES
(1, 1, 'Lead Coordinator', 8),
(2, 2, 'Volunteer Captain', 6),
(3, 3, 'Finance Desk', 5),
(4, 4, 'Registration Lead', 7),
(5, 5, 'Field Supervisor', 8),
(6, 6, 'Operations Support', 6),
(7, 7, 'Event Planner', 7),
(8, 8, 'Community Liaison', 5),
(9, 9, 'Data Support', 6),
(10, 10, 'Program Lead', 8),
(11, 11, 'HR Support', 4),
(12, 12, 'Admin Support', 5),
(13, 13, 'Program Host', 7),
(14, 14, 'Outreach Desk', 6),
(15, 15, 'Donor Welcome', 5),
(16, 16, 'Supply Desk', 6),
(17, 17, 'Accounting Booth', 4),
(18, 18, 'Venue Monitor', 7),
(19, 19, 'Health Guidance', 6),
(20, 20, 'Logistics Lead', 8),
(21, 21, 'Clinic Support', 5),
(22, 22, 'Transport Desk', 6),
(23, 23, 'Quality Check', 4),
(24, 24, 'Guest Support', 5),
(25, 25, 'Procurement Desk', 6),
(26, 26, 'Inventory Control', 5),
(27, 27, 'Program Assistant', 7),
(28, 28, 'Volunteer Support', 6),
(29, 29, 'Records Desk', 4),
(30, 30, 'Community Support', 7);

INSERT INTO Payable (Staff_ID, Supplier_ID, Amount_Due, Due_Date, Status, Date_Issued) VALUES
(1, 1, 920.00, '2025-01-20', 'Paid', '2025-01-05'),
(2, 2, 880.00, '2025-01-27', 'Pending', '2025-01-10'),
(3, 3, 1110.00, '2025-02-03', 'Paid', '2025-01-17'),
(4, 4, 960.00, '2025-02-10', 'Pending', '2025-01-24'),
(5, 5, 1350.00, '2025-02-17', 'Paid', '2025-01-31'),
(6, 6, 1200.00, '2025-02-24', 'Pending', '2025-02-07'),
(7, 7, 1015.00, '2025-03-03', 'Paid', '2025-02-14'),
(8, 8, 980.00, '2025-03-10', 'Pending', '2025-02-21'),
(9, 9, 1425.00, '2025-03-17', 'Paid', '2025-02-28'),
(10, 10, 1560.00, '2025-03-24', 'Pending', '2025-03-07'),
(11, 11, 875.00, '2025-03-31', 'Paid', '2025-03-14'),
(12, 12, 930.00, '2025-04-07', 'Pending', '2025-03-21'),
(13, 13, 1180.00, '2025-04-14', 'Paid', '2025-03-28'),
(14, 14, 990.00, '2025-04-21', 'Pending', '2025-04-04'),
(15, 15, 1440.00, '2025-04-28', 'Paid', '2025-04-11'),
(16, 16, 1265.00, '2025-05-05', 'Pending', '2025-04-18'),
(17, 17, 1090.00, '2025-05-12', 'Paid', '2025-04-25'),
(18, 18, 1160.00, '2025-05-19', 'Pending', '2025-05-02'),
(19, 19, 845.00, '2025-05-26', 'Paid', '2025-05-09'),
(20, 20, 1295.00, '2025-06-02', 'Pending', '2025-05-16'),
(21, 21, 1215.00, '2025-06-09', 'Paid', '2025-05-23'),
(22, 22, 1330.00, '2025-06-16', 'Pending', '2025-05-30'),
(23, 23, 955.00, '2025-06-23', 'Paid', '2025-06-06'),
(24, 24, 1480.00, '2025-06-30', 'Pending', '2025-06-13'),
(25, 25, 1125.00, '2025-07-07', 'Paid', '2025-06-20'),
(26, 26, 905.00, '2025-07-14', 'Pending', '2025-06-27'),
(27, 27, 1395.00, '2025-07-21', 'Paid', '2025-07-04'),
(28, 28, 1260.00, '2025-07-28', 'Pending', '2025-07-11'),
(29, 29, 1175.00, '2025-08-04', 'Paid', '2025-07-18'),
(30, 30, 1525.00, '2025-08-11', 'Pending', '2025-07-25');

UPDATE Donor
SET Birth_date = CASE Donor_ID
    WHEN 1 THEN '2001-03-14'
    WHEN 2 THEN '1999-08-20'
    WHEN 3 THEN '1997-12-01'
    WHEN 4 THEN '1996-05-09'
    WHEN 5 THEN '1989-06-15'
    WHEN 6 THEN '1987-02-11'
    WHEN 7 THEN '1984-09-03'
    WHEN 8 THEN '1981-12-18'
    WHEN 9 THEN '1979-07-27'
    WHEN 10 THEN '1977-04-11'
    WHEN 11 THEN '1974-11-23'
    WHEN 12 THEN '1972-01-17'
    WHEN 13 THEN '1969-05-06'
    WHEN 14 THEN '1967-08-30'
    WHEN 15 THEN '1965-02-22'
    WHEN 16 THEN '1962-06-10'
    WHEN 17 THEN '1959-09-05'
    WHEN 18 THEN '1957-12-29'
    WHEN 19 THEN '1955-03-14'
    WHEN 20 THEN '1952-07-21'
    WHEN 21 THEN '1950-10-08'
    WHEN 22 THEN '1948-01-13'
    WHEN 23 THEN '1993-04-25'
    WHEN 24 THEN '1991-11-16'
    WHEN 25 THEN '1986-03-08'
    WHEN 26 THEN '1970-12-12'
    WHEN 27 THEN '1960-06-18'
    WHEN 28 THEN '1954-09-09'
    WHEN 29 THEN '1982-02-27'
    WHEN 30 THEN '1994-07-04'
END,
Country = CASE Donor_ID
    WHEN 1 THEN 'USA'
    WHEN 2 THEN 'USA'
    WHEN 3 THEN 'USA'
    WHEN 4 THEN 'USA'
    WHEN 5 THEN 'USA'
    WHEN 6 THEN 'USA'
    WHEN 7 THEN 'Canada'
    WHEN 8 THEN 'Canada'
    WHEN 9 THEN 'Canada'
    WHEN 10 THEN 'Canada'
    WHEN 11 THEN 'United Kingdom'
    WHEN 12 THEN 'United Kingdom'
    WHEN 13 THEN 'United Kingdom'
    WHEN 14 THEN 'United Kingdom'
    WHEN 15 THEN 'Australia'
    WHEN 16 THEN 'Australia'
    WHEN 17 THEN 'Australia'
    WHEN 18 THEN 'Australia'
    WHEN 19 THEN 'Germany'
    WHEN 20 THEN 'Germany'
    WHEN 21 THEN 'Germany'
    WHEN 22 THEN 'Germany'
    WHEN 23 THEN 'Singapore'
    WHEN 24 THEN 'Singapore'
    WHEN 25 THEN 'Singapore'
    WHEN 26 THEN 'USA'
    WHEN 27 THEN 'USA'
    WHEN 28 THEN 'USA'
    WHEN 29 THEN 'USA'
    WHEN 30 THEN 'USA'
END,
Location = CASE Donor_ID
    WHEN 1 THEN 'New York'
    WHEN 2 THEN 'California'
    WHEN 3 THEN 'Illinois'
    WHEN 4 THEN 'Washington'
    WHEN 5 THEN 'Texas'
    WHEN 6 THEN 'Massachusetts'
    WHEN 7 THEN 'Ontario'
    WHEN 8 THEN 'Ontario'
    WHEN 9 THEN 'British Columbia'
    WHEN 10 THEN 'Ontario'
    WHEN 11 THEN 'England'
    WHEN 12 THEN 'England'
    WHEN 13 THEN 'England'
    WHEN 14 THEN 'Greater Manchester'
    WHEN 15 THEN 'New South Wales'
    WHEN 16 THEN 'Victoria'
    WHEN 17 THEN 'Queensland'
    WHEN 18 THEN 'New South Wales'
    WHEN 19 THEN 'Berlin'
    WHEN 20 THEN 'Bavaria'
    WHEN 21 THEN 'Hamburg'
    WHEN 22 THEN 'Berlin'
    WHEN 23 THEN 'Central Region'
    WHEN 24 THEN 'North-East Region'
    WHEN 25 THEN 'West Region'
    WHEN 26 THEN 'Pennsylvania'
    WHEN 27 THEN 'Colorado'
    WHEN 28 THEN 'Georgia'
    WHEN 29 THEN 'Oregon'
    WHEN 30 THEN 'Arizona'
END,
City = CASE Donor_ID
    WHEN 1 THEN 'New York'
    WHEN 2 THEN 'San Francisco'
    WHEN 3 THEN 'Chicago'
    WHEN 4 THEN 'Seattle'
    WHEN 5 THEN 'Houston'
    WHEN 6 THEN 'Boston'
    WHEN 7 THEN 'Toronto'
    WHEN 8 THEN 'Toronto'
    WHEN 9 THEN 'Vancouver'
    WHEN 10 THEN 'Toronto'
    WHEN 11 THEN 'London'
    WHEN 12 THEN 'London'
    WHEN 13 THEN 'Manchester'
    WHEN 14 THEN 'Manchester'
    WHEN 15 THEN 'Sydney'
    WHEN 16 THEN 'Melbourne'
    WHEN 17 THEN 'Brisbane'
    WHEN 18 THEN 'Sydney'
    WHEN 19 THEN 'Berlin'
    WHEN 20 THEN 'Munich'
    WHEN 21 THEN 'Hamburg'
    WHEN 22 THEN 'Berlin'
    WHEN 23 THEN 'Singapore'
    WHEN 24 THEN 'Singapore'
    WHEN 25 THEN 'Singapore'
    WHEN 26 THEN 'Philadelphia'
    WHEN 27 THEN 'Denver'
    WHEN 28 THEN 'Atlanta'
    WHEN 29 THEN 'Portland'
    WHEN 30 THEN 'Phoenix'
END,
Gender = CASE Donor_ID
    WHEN 1 THEN 'Female'
    WHEN 2 THEN 'Female'
    WHEN 3 THEN 'Male'
    WHEN 4 THEN 'Female'
    WHEN 5 THEN 'Male'
    WHEN 6 THEN 'Female'
    WHEN 7 THEN 'Female'
    WHEN 8 THEN 'Female'
    WHEN 9 THEN 'Male'
    WHEN 10 THEN 'Female'
    WHEN 11 THEN 'Male'
    WHEN 12 THEN 'Female'
    WHEN 13 THEN 'Female'
    WHEN 14 THEN 'Female'
    WHEN 15 THEN 'Male'
    WHEN 16 THEN 'Female'
    WHEN 17 THEN 'Male'
    WHEN 18 THEN 'Female'
    WHEN 19 THEN 'Male'
    WHEN 20 THEN 'Female'
    WHEN 21 THEN 'Male'
    WHEN 22 THEN 'Female'
    WHEN 23 THEN 'Female'
    WHEN 24 THEN 'Female'
    WHEN 25 THEN 'Female'
    WHEN 26 THEN 'Male'
    WHEN 27 THEN 'Female'
    WHEN 28 THEN 'Male'
    WHEN 29 THEN 'Female'
    WHEN 30 THEN 'Male'
END;

UPDATE Staff
SET Birth_date = CASE Staff_ID
    WHEN 1 THEN '1998-02-11'
    WHEN 2 THEN '1996-03-19'
    WHEN 3 THEN '1994-04-21'
    WHEN 4 THEN '1991-05-09'
    WHEN 5 THEN '1988-06-14'
    WHEN 6 THEN '1986-07-18'
    WHEN 7 THEN '1984-08-03'
    WHEN 8 THEN '1981-09-26'
    WHEN 9 THEN '1978-10-12'
    WHEN 10 THEN '1976-11-07'
    WHEN 11 THEN '1973-12-10'
    WHEN 12 THEN '1971-01-05'
    WHEN 13 THEN '1969-02-27'
    WHEN 14 THEN '1966-03-23'
    WHEN 15 THEN '1964-04-30'
    WHEN 16 THEN '1961-05-17'
    WHEN 17 THEN '1958-06-09'
    WHEN 18 THEN '1955-07-11'
    WHEN 19 THEN '1992-08-29'
    WHEN 20 THEN '1990-09-02'
    WHEN 21 THEN '1987-10-18'
    WHEN 22 THEN '1985-11-15'
    WHEN 23 THEN '1983-12-21'
    WHEN 24 THEN '1980-01-29'
    WHEN 25 THEN '1977-02-16'
    WHEN 26 THEN '1974-03-07'
    WHEN 27 THEN '1972-04-19'
    WHEN 28 THEN '1968-05-25'
    WHEN 29 THEN '1962-06-28'
    WHEN 30 THEN '1959-07-13'
END,
Role = CASE Staff_ID
    WHEN 1 THEN 'Program Manager'
    WHEN 2 THEN 'Volunteer Coordinator'
    WHEN 3 THEN 'Finance Officer'
    WHEN 4 THEN 'Outreach Coordinator'
    WHEN 5 THEN 'Case Specialist'
    WHEN 6 THEN 'Operations Analyst'
    WHEN 7 THEN 'Program Manager'
    WHEN 8 THEN 'Volunteer Coordinator'
    WHEN 9 THEN 'Data Officer'
    WHEN 10 THEN 'Senior Manager'
    WHEN 11 THEN 'HR Specialist'
    WHEN 12 THEN 'Administrative Assistant'
    WHEN 13 THEN 'Program Manager'
    WHEN 14 THEN 'Outreach Coordinator'
    WHEN 15 THEN 'Donor Relations'
    WHEN 16 THEN 'Logistics Coordinator'
    WHEN 17 THEN 'Finance Officer'
    WHEN 18 THEN 'Operations Analyst'
    WHEN 19 THEN 'Case Specialist'
    WHEN 20 THEN 'Support Worker'
    WHEN 21 THEN 'Clinic Coordinator'
    WHEN 22 THEN 'Logistics Coordinator'
    WHEN 23 THEN 'Quality Officer'
    WHEN 24 THEN 'Event Assistant'
    WHEN 25 THEN 'Procurement Officer'
    WHEN 26 THEN 'Inventory Clerk'
    WHEN 27 THEN 'Program Assistant'
    WHEN 28 THEN 'Volunteer Coordinator'
    WHEN 29 THEN 'Records Manager'
    WHEN 30 THEN 'Community Liaison'
END,
Country = CASE Staff_ID
    WHEN 1 THEN 'USA'
    WHEN 2 THEN 'USA'
    WHEN 3 THEN 'USA'
    WHEN 4 THEN 'USA'
    WHEN 5 THEN 'USA'
    WHEN 6 THEN 'Canada'
    WHEN 7 THEN 'Canada'
    WHEN 8 THEN 'Canada'
    WHEN 9 THEN 'United Kingdom'
    WHEN 10 THEN 'United Kingdom'
    WHEN 11 THEN 'United Kingdom'
    WHEN 12 THEN 'Australia'
    WHEN 13 THEN 'Australia'
    WHEN 14 THEN 'Australia'
    WHEN 15 THEN 'Germany'
    WHEN 16 THEN 'Germany'
    WHEN 17 THEN 'Germany'
    WHEN 18 THEN 'Singapore'
    WHEN 19 THEN 'Singapore'
    WHEN 20 THEN 'USA'
    WHEN 21 THEN 'USA'
    WHEN 22 THEN 'USA'
    WHEN 23 THEN 'USA'
    WHEN 24 THEN 'USA'
    WHEN 25 THEN 'USA'
    WHEN 26 THEN 'USA'
    WHEN 27 THEN 'USA'
    WHEN 28 THEN 'USA'
    WHEN 29 THEN 'Canada'
    WHEN 30 THEN 'United Kingdom'
END,
Location = CASE Staff_ID
    WHEN 1 THEN 'New York'
    WHEN 2 THEN 'Illinois'
    WHEN 3 THEN 'Washington'
    WHEN 4 THEN 'Texas'
    WHEN 5 THEN 'Massachusetts'
    WHEN 6 THEN 'Ontario'
    WHEN 7 THEN 'Ontario'
    WHEN 8 THEN 'British Columbia'
    WHEN 9 THEN 'England'
    WHEN 10 THEN 'England'
    WHEN 11 THEN 'Greater Manchester'
    WHEN 12 THEN 'New South Wales'
    WHEN 13 THEN 'Victoria'
    WHEN 14 THEN 'Queensland'
    WHEN 15 THEN 'Berlin'
    WHEN 16 THEN 'Bavaria'
    WHEN 17 THEN 'Hamburg'
    WHEN 18 THEN 'Central Region'
    WHEN 19 THEN 'North-East Region'
    WHEN 20 THEN 'Pennsylvania'
    WHEN 21 THEN 'Colorado'
    WHEN 22 THEN 'Georgia'
    WHEN 23 THEN 'Oregon'
    WHEN 24 THEN 'Arizona'
    WHEN 25 THEN 'California'
    WHEN 26 THEN 'Florida'
    WHEN 27 THEN 'Washington'
    WHEN 28 THEN 'New York'
    WHEN 29 THEN 'Ontario'
    WHEN 30 THEN 'England'
END,
City = CASE Staff_ID
    WHEN 1 THEN 'New York'
    WHEN 2 THEN 'Chicago'
    WHEN 3 THEN 'Seattle'
    WHEN 4 THEN 'Houston'
    WHEN 5 THEN 'Boston'
    WHEN 6 THEN 'Toronto'
    WHEN 7 THEN 'Toronto'
    WHEN 8 THEN 'Vancouver'
    WHEN 9 THEN 'London'
    WHEN 10 THEN 'London'
    WHEN 11 THEN 'Manchester'
    WHEN 12 THEN 'Sydney'
    WHEN 13 THEN 'Melbourne'
    WHEN 14 THEN 'Brisbane'
    WHEN 15 THEN 'Berlin'
    WHEN 16 THEN 'Munich'
    WHEN 17 THEN 'Hamburg'
    WHEN 18 THEN 'Singapore'
    WHEN 19 THEN 'Singapore'
    WHEN 20 THEN 'Philadelphia'
    WHEN 21 THEN 'Denver'
    WHEN 22 THEN 'Atlanta'
    WHEN 23 THEN 'Portland'
    WHEN 24 THEN 'Phoenix'
    WHEN 25 THEN 'San Francisco'
    WHEN 26 THEN 'Miami'
    WHEN 27 THEN 'Seattle'
    WHEN 28 THEN 'New York'
    WHEN 29 THEN 'Toronto'
    WHEN 30 THEN 'London'
END,
Gender = CASE Staff_ID
    WHEN 1 THEN 'Female'
    WHEN 2 THEN 'Female'
    WHEN 3 THEN 'Female'
    WHEN 4 THEN 'Male'
    WHEN 5 THEN 'Female'
    WHEN 6 THEN 'Male'
    WHEN 7 THEN 'Female'
    WHEN 8 THEN 'Female'
    WHEN 9 THEN 'Female'
    WHEN 10 THEN 'Male'
    WHEN 11 THEN 'Female'
    WHEN 12 THEN 'Male'
    WHEN 13 THEN 'Female'
    WHEN 14 THEN 'Female'
    WHEN 15 THEN 'Female'
    WHEN 16 THEN 'Male'
    WHEN 17 THEN 'Female'
    WHEN 18 THEN 'Male'
    WHEN 19 THEN 'Female'
    WHEN 20 THEN 'Male'
    WHEN 21 THEN 'Female'
    WHEN 22 THEN 'Male'
    WHEN 23 THEN 'Female'
    WHEN 24 THEN 'Male'
    WHEN 25 THEN 'Female'
    WHEN 26 THEN 'Male'
    WHEN 27 THEN 'Female'
    WHEN 28 THEN 'Male'
    WHEN 29 THEN 'Female'
    WHEN 30 THEN 'Male'
END;

UPDATE Supplier
SET Country = CASE Supplier_ID
    WHEN 1 THEN 'USA'
    WHEN 2 THEN 'USA'
    WHEN 3 THEN 'USA'
    WHEN 4 THEN 'USA'
    WHEN 5 THEN 'Canada'
    WHEN 6 THEN 'Canada'
    WHEN 7 THEN 'Canada'
    WHEN 8 THEN 'United Kingdom'
    WHEN 9 THEN 'United Kingdom'
    WHEN 10 THEN 'United Kingdom'
    WHEN 11 THEN 'Australia'
    WHEN 12 THEN 'Australia'
    WHEN 13 THEN 'Australia'
    WHEN 14 THEN 'Germany'
    WHEN 15 THEN 'Germany'
    WHEN 16 THEN 'Germany'
    WHEN 17 THEN 'Singapore'
    WHEN 18 THEN 'Singapore'
    WHEN 19 THEN 'Singapore'
    WHEN 20 THEN 'USA'
    WHEN 21 THEN 'USA'
    WHEN 22 THEN 'USA'
    WHEN 23 THEN 'USA'
    WHEN 24 THEN 'USA'
    WHEN 25 THEN 'USA'
    WHEN 26 THEN 'Canada'
    WHEN 27 THEN 'United Kingdom'
    WHEN 28 THEN 'Germany'
    WHEN 29 THEN 'Australia'
    WHEN 30 THEN 'USA'
END,
Location = CASE Supplier_ID
    WHEN 1 THEN 'New York'
    WHEN 2 THEN 'California'
    WHEN 3 THEN 'Illinois'
    WHEN 4 THEN 'Texas'
    WHEN 5 THEN 'Ontario'
    WHEN 6 THEN 'Ontario'
    WHEN 7 THEN 'British Columbia'
    WHEN 8 THEN 'England'
    WHEN 9 THEN 'England'
    WHEN 10 THEN 'Greater Manchester'
    WHEN 11 THEN 'New South Wales'
    WHEN 12 THEN 'Victoria'
    WHEN 13 THEN 'Queensland'
    WHEN 14 THEN 'Berlin'
    WHEN 15 THEN 'Bavaria'
    WHEN 16 THEN 'Berlin'
    WHEN 17 THEN 'Central Region'
    WHEN 18 THEN 'Central Region'
    WHEN 19 THEN 'North-East Region'
    WHEN 20 THEN 'Pennsylvania'
    WHEN 21 THEN 'Colorado'
    WHEN 22 THEN 'Georgia'
    WHEN 23 THEN 'Oregon'
    WHEN 24 THEN 'Arizona'
    WHEN 25 THEN 'Washington'
    WHEN 26 THEN 'Ontario'
    WHEN 27 THEN 'England'
    WHEN 28 THEN 'Hamburg'
    WHEN 29 THEN 'Victoria'
    WHEN 30 THEN 'Florida'
END,
City = CASE Supplier_ID
    WHEN 1 THEN 'New York'
    WHEN 2 THEN 'San Francisco'
    WHEN 3 THEN 'Chicago'
    WHEN 4 THEN 'Houston'
    WHEN 5 THEN 'Toronto'
    WHEN 6 THEN 'Toronto'
    WHEN 7 THEN 'Vancouver'
    WHEN 8 THEN 'London'
    WHEN 9 THEN 'London'
    WHEN 10 THEN 'Manchester'
    WHEN 11 THEN 'Sydney'
    WHEN 12 THEN 'Melbourne'
    WHEN 13 THEN 'Brisbane'
    WHEN 14 THEN 'Berlin'
    WHEN 15 THEN 'Munich'
    WHEN 16 THEN 'Berlin'
    WHEN 17 THEN 'Singapore'
    WHEN 18 THEN 'Singapore'
    WHEN 19 THEN 'Singapore'
    WHEN 20 THEN 'Philadelphia'
    WHEN 21 THEN 'Denver'
    WHEN 22 THEN 'Atlanta'
    WHEN 23 THEN 'Portland'
    WHEN 24 THEN 'Phoenix'
    WHEN 25 THEN 'Seattle'
    WHEN 26 THEN 'Toronto'
    WHEN 27 THEN 'London'
    WHEN 28 THEN 'Hamburg'
    WHEN 29 THEN 'Melbourne'
    WHEN 30 THEN 'Miami'
END;

UPDATE Event
SET Date = CASE Event_ID
    WHEN 23 THEN '2025-11-11'
    WHEN 24 THEN '2025-11-23'
    WHEN 25 THEN '2025-12-05'
    WHEN 26 THEN '2025-12-18'
    WHEN 27 THEN '2026-01-09'
    WHEN 28 THEN '2026-02-15'
    WHEN 29 THEN '2026-03-29'
    WHEN 30 THEN '2026-04-12'
    ELSE Date
END,
Country = CASE Event_ID
    WHEN 1 THEN 'USA'
    WHEN 2 THEN 'USA'
    WHEN 3 THEN 'USA'
    WHEN 4 THEN 'USA'
    WHEN 5 THEN 'Canada'
    WHEN 6 THEN 'Canada'
    WHEN 7 THEN 'United Kingdom'
    WHEN 8 THEN 'United Kingdom'
    WHEN 9 THEN 'Australia'
    WHEN 10 THEN 'Australia'
    WHEN 11 THEN 'Germany'
    WHEN 12 THEN 'Germany'
    WHEN 13 THEN 'Singapore'
    WHEN 14 THEN 'Singapore'
    WHEN 15 THEN 'USA'
    WHEN 16 THEN 'USA'
    WHEN 17 THEN 'Canada'
    WHEN 18 THEN 'United Kingdom'
    WHEN 19 THEN 'Germany'
    WHEN 20 THEN 'USA'
    WHEN 21 THEN 'Australia'
    WHEN 22 THEN 'Singapore'
    WHEN 23 THEN 'USA'
    WHEN 24 THEN 'Canada'
    WHEN 25 THEN 'United Kingdom'
    WHEN 26 THEN 'Australia'
    WHEN 27 THEN 'Germany'
    WHEN 28 THEN 'Singapore'
    WHEN 29 THEN 'USA'
    WHEN 30 THEN 'Canada'
    ELSE Country
END,
Location = CASE Event_ID
    WHEN 1 THEN 'New York'
    WHEN 2 THEN 'Illinois'
    WHEN 3 THEN 'Texas'
    WHEN 4 THEN 'California'
    WHEN 5 THEN 'Ontario'
    WHEN 6 THEN 'Ontario'
    WHEN 7 THEN 'England'
    WHEN 8 THEN 'Greater Manchester'
    WHEN 9 THEN 'New South Wales'
    WHEN 10 THEN 'Victoria'
    WHEN 11 THEN 'Berlin'
    WHEN 12 THEN 'Bavaria'
    WHEN 13 THEN 'Central Region'
    WHEN 14 THEN 'Central Region'
    WHEN 15 THEN 'Colorado'
    WHEN 16 THEN 'Pennsylvania'
    WHEN 17 THEN 'British Columbia'
    WHEN 18 THEN 'England'
    WHEN 19 THEN 'Hamburg'
    WHEN 20 THEN 'Washington'
    WHEN 21 THEN 'Queensland'
    WHEN 22 THEN 'North-East Region'
    WHEN 23 THEN 'Arizona'
    WHEN 24 THEN 'Ontario'
    WHEN 25 THEN 'England'
    WHEN 26 THEN 'Victoria'
    WHEN 27 THEN 'Berlin'
    WHEN 28 THEN 'Central Region'
    WHEN 29 THEN 'New York'
    WHEN 30 THEN 'Ontario'
    ELSE Location
END,
City = CASE Event_ID
    WHEN 1 THEN 'New York'
    WHEN 2 THEN 'Chicago'
    WHEN 3 THEN 'Houston'
    WHEN 4 THEN 'San Francisco'
    WHEN 5 THEN 'Toronto'
    WHEN 6 THEN 'Toronto'
    WHEN 7 THEN 'London'
    WHEN 8 THEN 'Manchester'
    WHEN 9 THEN 'Sydney'
    WHEN 10 THEN 'Melbourne'
    WHEN 11 THEN 'Berlin'
    WHEN 12 THEN 'Munich'
    WHEN 13 THEN 'Singapore'
    WHEN 14 THEN 'Singapore'
    WHEN 15 THEN 'Denver'
    WHEN 16 THEN 'Philadelphia'
    WHEN 17 THEN 'Vancouver'
    WHEN 18 THEN 'London'
    WHEN 19 THEN 'Hamburg'
    WHEN 20 THEN 'Seattle'
    WHEN 21 THEN 'Brisbane'
    WHEN 22 THEN 'Singapore'
    WHEN 23 THEN 'Phoenix'
    WHEN 24 THEN 'Toronto'
    WHEN 25 THEN 'London'
    WHEN 26 THEN 'Melbourne'
    WHEN 27 THEN 'Berlin'
    WHEN 28 THEN 'Singapore'
    WHEN 29 THEN 'New York'
    WHEN 30 THEN 'Toronto'
    ELSE City
END;

INSERT INTO Gift (Inventory_ID, Donor_ID, Gift_Date) VALUES
(2, 1, '2025-08-09'),
(5, 1, '2025-10-04'),
(9, 1, '2025-12-06'),
(3, 1, '2026-01-17'),
(7, 1, '2026-03-07'),
(12, 1, '2026-04-12'),
(6, 5, '2025-08-23'),
(10, 5, '2025-11-01'),
(14, 5, '2025-12-20'),
(18, 5, '2026-02-14'),
(21, 5, '2026-04-05'),
(4, 14, '2025-09-13'),
(8, 14, '2025-10-25'),
(15, 14, '2025-12-13'),
(20, 14, '2026-02-28'),
(1, 21, '2025-08-30'),
(11, 21, '2025-10-18'),
(13, 21, '2025-12-27'),
(16, 21, '2026-01-31'),
(24, 21, '2026-03-28'),
(22, 27, '2025-09-27'),
(25, 27, '2025-11-22'),
(27, 27, '2026-01-10'),
(29, 27, '2026-04-12'),
(5, 10, '2025-08-16'),
(9, 10, '2025-11-08'),
(14, 10, '2026-02-07'),
(17, 18, '2025-09-06'),
(19, 18, '2025-12-20'),
(23, 18, '2026-03-14');

INSERT INTO Receivable (Donor_ID, Amount_Due, Due_Date, Receivable_Type) VALUES
(1, 4200.00, '2025-08-18', 'Campaign Gift'),
(1, 5100.00, '2025-11-14', 'Major Donation'),
(1, 3800.00, '2026-02-06', 'Emergency Appeal'),
(1, 2400.00, '2026-04-10', 'Monthly Circle'),
(5, 2600.00, '2025-09-12', 'Campaign Gift'),
(5, 3400.00, '2025-12-05', 'Community Drive'),
(5, 4200.00, '2026-03-13', 'Major Donation'),
(10, 2800.00, '2025-09-26', 'Campaign Gift'),
(10, 4700.00, '2026-01-16', 'Sponsorship'),
(14, 1900.00, '2025-08-29', 'Donation'),
(14, 2600.00, '2025-10-31', 'Pledge'),
(14, 3600.00, '2026-03-20', 'Campaign Gift'),
(18, 5300.00, '2025-09-19', 'Grant Match'),
(18, 4400.00, '2026-01-30', 'Major Donation'),
(21, 2200.00, '2025-08-22', 'Pledge'),
(21, 2800.00, '2025-12-12', 'Donation'),
(21, 6100.00, '2026-04-04', 'Major Donation'),
(23, 1500.00, '2025-11-07', 'Donation'),
(24, 1750.00, '2026-02-20', 'Pledge'),
(25, 4300.00, '2025-10-10', 'Campaign Gift'),
(26, 2100.00, '2025-12-19', 'Donation'),
(27, 6900.00, '2025-09-05', 'Major Donation'),
(27, 5200.00, '2026-03-06', 'Annual Circle'),
(30, 2400.00, '2026-04-12', 'Donation');

INSERT INTO Tax_Receipt (Receivable_ID, Issue_Date) VALUES
(31, '2025-08-25'),
(32, '2025-11-21'),
(33, '2026-02-13'),
(34, '2026-04-15'),
(35, '2025-09-19'),
(36, '2025-12-12'),
(37, '2026-03-20'),
(38, '2025-10-03'),
(39, '2026-01-23'),
(40, '2025-09-05'),
(41, '2025-11-07'),
(42, '2026-03-27'),
(43, '2025-09-26'),
(44, '2026-02-06'),
(45, '2025-08-29'),
(46, '2025-12-19'),
(47, '2026-04-11'),
(48, '2025-11-14'),
(49, '2026-02-27'),
(50, '2025-10-17'),
(51, '2025-12-26'),
(52, '2025-09-12'),
(53, '2026-03-13'),
(54, '2026-04-15');

INSERT INTO Feedback (Donor_ID, Feedback_Date, Feedback_Content) VALUES
(1, '2025-08-11', 'The autumn appeal communication was especially clear.'),
(1, '2025-11-15', 'The follow-up after my larger gift felt very personal.'),
(1, '2026-02-08', 'Would like more dashboard comparisons across campaigns.'),
(5, '2025-09-14', 'Volunteer coordination at the Seattle event was excellent.'),
(5, '2026-03-16', 'The case stories made the impact much easier to understand.'),
(10, '2025-08-24', 'I appreciated the detailed medical program update.'),
(10, '2026-01-18', 'The receipt process was fast and professional.'),
(14, '2025-10-12', 'Community updates from Austin were very helpful.'),
(14, '2026-03-22', 'Please add more event outcome summaries.'),
(18, '2025-09-21', 'The donor journey feels smooth and organized.'),
(18, '2026-02-01', 'Would love a yearly giving summary in one view.'),
(21, '2025-08-28', 'The clinic outreach photos were meaningful.'),
(21, '2025-12-14', 'Support hotline response time was strong.'),
(21, '2026-04-08', 'The spring campaign messaging was compelling.'),
(23, '2025-11-09', 'Data on program reach was especially convincing.'),
(25, '2025-10-18', 'I liked the blend of local updates and financial transparency.'),
(27, '2025-09-07', 'Annual circle onboarding was very easy.'),
(27, '2026-03-08', 'The volunteer newsletter was warm and informative.'),
(30, '2026-04-13', 'Overall, the latest campaign felt polished and trustworthy.');

INSERT INTO Event_Staff (Event_ID, Staff_ID, Role, Hours) VALUES
(23, 5, 'Medical Support', 6),
(23, 16, 'Logistics', 5),
(23, 24, 'Guest Services', 4),
(24, 6, 'Operations', 7),
(24, 14, 'Outreach', 5),
(24, 21, 'Registration', 4),
(25, 10, 'Host', 6),
(25, 15, 'Donor Desk', 5),
(25, 22, 'Transport', 4),
(26, 3, 'Finance Desk', 5),
(26, 8, 'Volunteer Lead', 6),
(26, 27, 'Program Support', 4),
(27, 1, 'Program Lead', 7),
(27, 20, 'Community Support', 5),
(27, 28, 'Volunteer Support', 6),
(28, 4, 'Field Coordination', 6),
(28, 18, 'Venue Oversight', 5),
(28, 29, 'Records', 4),
(29, 7, 'Event Planning', 7),
(29, 11, 'HR Desk', 4),
(29, 25, 'Procurement', 5),
(30, 2, 'Volunteer Captain', 6),
(30, 9, 'Data Support', 5),
(30, 13, 'Program Host', 6);

INSERT INTO Payable (Staff_ID, Supplier_ID, Amount_Due, Due_Date, Status, Date_Issued) VALUES
(5, 8, 1680.00, '2025-09-15', 'Paid', '2025-08-28'),
(6, 11, 1420.00, '2025-10-06', 'Pending', '2025-09-12'),
(10, 15, 1895.00, '2025-11-03', 'Paid', '2025-10-10'),
(14, 18, 1310.00, '2025-12-08', 'Pending', '2025-11-14'),
(15, 20, 1760.00, '2026-01-12', 'Pending', '2025-12-19'),
(18, 23, 980.00, '2026-02-02', 'Paid', '2026-01-09'),
(21, 24, 1510.00, '2026-02-23', 'Pending', '2026-01-30'),
(22, 27, 1640.00, '2026-03-09', 'Pending', '2026-02-13'),
(25, 28, 1190.00, '2026-03-23', 'Paid', '2026-02-27'),
(27, 30, 1725.00, '2026-04-06', 'Pending', '2026-03-13'),
(28, 21, 1340.00, '2026-04-18', 'Pending', '2026-03-27'),
(30, 26, 1495.00, '2026-04-12', 'Pending', '2026-03-20');

INSERT INTO Staff (Donor_ID, First_Name, Last_Name, Country, Location, City, Schedule, Phone_Number, Email, Staff_Type, Role, Birth_date, Gender) VALUES
(NULL, 'Rina', 'Fischer', 'Germany', 'Berlin', 'Berlin', 'Mon-Fri 09:00-17:00', '3000000031', 'staff31@dmis.org', 'Full-time', 'Program Manager', '1985-08-18', 'Female'),
(NULL, 'Samuel', 'Ng', 'Singapore', 'Central Region', 'Singapore', 'Tue-Sat 10:00-18:00', '3000000032', 'staff32@dmis.org', 'Full-time', 'Operations Analyst', '1987-02-10', 'Male'),
(NULL, 'Talia', 'Morgan', 'Canada', 'Ontario', 'Toronto', 'Mon-Fri 08:30-16:30', '3000000033', 'staff33@dmis.org', 'Part-time', 'Volunteer Coordinator', '1991-11-03', 'Female'),
(NULL, 'Oliver', 'Reid', 'Australia', 'New South Wales', 'Sydney', 'Wed-Sun 11:00-19:00', '3000000034', 'staff34@dmis.org', 'Part-time', 'Outreach Coordinator', '1984-04-09', 'Male');

INSERT INTO Event (Event_Name, Date, Country, Location, City) VALUES
('Toronto Winter Relief Forum', '2025-12-12', 'Canada', 'Ontario', 'Toronto'),
('London Community Recovery Fair', '2026-01-16', 'United Kingdom', 'England', 'London'),
('Singapore Care Connect Day', '2026-02-18', 'Singapore', 'Central Region', 'Singapore'),
('Berlin Outreach Lab', '2026-02-26', 'Germany', 'Berlin', 'Berlin'),
('New York Community Impact Week', '2026-03-08', 'USA', 'New York', 'New York'),
('Sydney Family Wellness Day', '2026-03-21', 'Australia', 'New South Wales', 'Sydney'),
('Toronto Spring Volunteer Expo', '2026-04-06', 'Canada', 'Ontario', 'Toronto'),
('Singapore Donor Care Summit', '2026-04-15', 'Singapore', 'Central Region', 'Singapore');

INSERT INTO Event_Staff (Event_ID, Staff_ID, Role, Hours) VALUES
(31, 6, 'Volunteer Coordination', 8),
(31, 29, 'Registration Desk', 5),
(31, 33, 'Program Host', 6),
(32, 9, 'Program Support', 7),
(32, 30, 'Operations Desk', 6),
(32, 11, 'Guest Services', 5),
(33, 18, 'Operations Lead', 8),
(33, 19, 'Donor Support', 6),
(33, 32, 'Data Operations', 7),
(34, 15, 'Outreach Support', 5),
(34, 17, 'Logistics Desk', 6),
(34, 31, 'Program Lead', 7),
(35, 1, 'Volunteer Support', 6),
(35, 2, 'Registration Desk', 4),
(35, 28, 'Community Outreach', 5),
(36, 12, 'Guest Services', 5),
(36, 14, 'Volunteer Support', 6),
(36, 34, 'Outreach Program', 7),
(37, 6, 'Volunteer Coordination', 7),
(37, 7, 'Program Support', 6),
(37, 33, 'Registration Desk', 5),
(38, 18, 'Operations Lead', 7),
(38, 19, 'Donor Support', 6),
(38, 32, 'Program Host', 8);

INSERT INTO Feedback (Donor_ID, Feedback_Date, Feedback_Content) VALUES
(7, '2025-12-13', 'Toronto volunteer handling was efficient and friendly.'),
(8, '2025-12-19', 'The year-end reporting for Ontario donors was much clearer this time.'),
(11, '2026-01-18', 'The London event follow-up felt thoughtful and timely.'),
(12, '2026-01-22', 'Please keep the comparative impact charts in the monthly recap.'),
(13, '2026-01-28', 'Manchester program updates were easy to understand.'),
(15, '2026-02-19', 'Sydney family support stories created a strong connection.'),
(18, '2026-02-24', 'The donor portal performance has improved noticeably.'),
(19, '2026-02-27', 'Berlin campaign messaging was concise and persuasive.'),
(21, '2026-03-03', 'Hamburg outreach examples helped show regional impact.'),
(23, '2026-03-10', 'The Singapore dashboard views feel much more actionable now.'),
(24, '2026-03-18', 'I would like one more export option for filtered reports.'),
(25, '2026-03-27', 'The staff communication after the event was excellent.'),
(27, '2026-04-02', 'Denver summary cards were useful for comparing programs.'),
(29, '2026-04-09', 'Portland donor updates were warm and specific.'),
(23, '2026-04-15', 'The latest Singapore donor summit felt polished and high trust.');

INSERT INTO Receivable (Donor_ID, Amount_Due, Due_Date, Receivable_Type) VALUES
(7, 3200.00, '2025-12-11', 'Toronto Relief Gift'),
(8, 2100.00, '2025-12-20', 'Ontario Community Drive'),
(11, 4100.00, '2026-01-15', 'London Giving Circle'),
(12, 2900.00, '2026-01-23', 'Campaign Gift'),
(15, 3600.00, '2026-02-17', 'Sydney Family Appeal'),
(19, 4500.00, '2026-02-25', 'Berlin Outreach Fund'),
(23, 5200.00, '2026-03-12', 'Singapore Care Campaign'),
(24, 3100.00, '2026-03-20', 'Community Donation'),
(7, 2700.00, '2026-04-05', 'Toronto Spring Drive'),
(23, 6800.00, '2026-04-15', 'Singapore Leadership Gift');

INSERT INTO Tax_Receipt (Receivable_ID, Issue_Date) VALUES
(55, '2025-12-18'),
(56, '2025-12-27'),
(57, '2026-01-22'),
(58, '2026-01-30'),
(59, '2026-02-24'),
(60, '2026-03-03'),
(61, '2026-03-19'),
(62, '2026-03-27'),
(63, '2026-04-12'),
(64, '2026-04-15');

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
