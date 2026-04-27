CREATE DATABASE Medi_optimise50;
GO
USE Medi_optimise50;
GO

CREATE TABLE USERS (
    user_id INT PRIMARY KEY IDENTITY(1,1),
    user_name VARCHAR(100),
    user_email VARCHAR(100) UNIQUE,
    user_password VARCHAR(100),
    user_phone VARCHAR(15)
);

CREATE TABLE ADMIN(
    admin_id INT PRIMARY KEY,
    admin_name VARCHAR(100),
    admin_email VARCHAR(100) UNIQUE,
    admin_password VARCHAR(100)
);

INSERT INTO ADMIN (admin_id, admin_name, admin_email, admin_password)   
VALUES (1, 'talish', 'talishfathima.24@gmail.com', 'talish03');

CREATE TABLE HOSPITALS(
    hospital_id INT PRIMARY KEY,
    hospital_name VARCHAR(100),
    hospital_loc VARCHAR(100),
    specialisation VARCHAR(100),
    contact VARCHAR(50) UNIQUE,
    procedures VARCHAR(100),
    reviews INT
);

INSERT INTO HOSPITALS VALUES (201, 'District Government Hospital Udupi', 'Ajjarkad, Udupi', 'General', '0820-2520001', 'Emergency, General Medicine', 4);
INSERT INTO HOSPITALS VALUES (202, 'Government Hospital Karkala', 'Karkala, Udupi', 'General', '0825-230204', 'General Medicine, Surgery', 3);
INSERT INTO HOSPITALS VALUES (203, 'Government Hospital Kundapura', 'Kundapura, Udupi', 'General', '9876700003', 'General Medicine, Emergency', 3);
INSERT INTO HOSPITALS VALUES (204, 'Ajekar Primary Health Centre', 'Ajekar, Udupi', 'Primary Care', '9876700004', 'Basic Healthcare, Vaccination', 3);
INSERT INTO HOSPITALS VALUES (205, 'Avarse Primary Health Centre', 'Avarse, Udupi', 'Primary Care', '9876700005', 'Basic Healthcare, Maternal Care', 3);
INSERT INTO HOSPITALS VALUES (206, 'Kasturba Hospital Manipal', 'Manipal, Udupi', 'Multi-speciality', '0820-2571967', 'Cardiology, Neurology, Orthopedics', 5);
INSERT INTO HOSPITALS VALUES (207, 'Dr TMA Pai Hospital', 'Udupi Town', 'Multi-speciality', '0820-2526501', 'General Medicine, Pediatrics, Surgery', 4);
INSERT INTO HOSPITALS VALUES (208, 'Adarsha Hospital', 'Udupi Town', 'Multi-speciality', '09663330864', 'Orthopedics, General Surgery', 4);
INSERT INTO HOSPITALS VALUES (209, 'New City Hospital', 'Udupi Town', 'General', '0820-2593132', 'General Medicine, Diagnostics', 4);
INSERT INTO HOSPITALS VALUES (210, 'Hi-Tech Medicare Hospital', 'Udupi', 'Multi-speciality', '0820-2533332', 'Emergency Care, General Medicine', 3);
INSERT INTO HOSPITALS VALUES (211, 'Mitra Hospital', 'Udupi', 'General', '0820-2520828', 'General Medicine, Diagnostics', 3);
INSERT INTO HOSPITALS VALUES(1, 'KMC Hospital Attavar', 'Attavar, Mangalore', 'Multi-speciality', '0824-2285000', 'Cardiology, Neurology, Orthopedics, Oncology', 5);
INSERT INTO HOSPITALS VALUES(2, 'KMC Hospital Ambedkar Circle', 'Jyothi Circle, Mangalore', 'Multi-speciality', '1800-1024647', 'General Medicine, Surgery, ICU', 4);
INSERT INTO HOSPITALS VALUES(3, 'AJ Hospital & Research Centre', 'Kuntikana, Mangalore', 'Multi-speciality', '0824-2225533', 'Oncology, Cardiology, Nephrology', 4);
INSERT INTO HOSPITALS VALUES(4, 'Yenepoya Medical College Hospital', 'Deralakatte, Mangalore', 'Multi-speciality', '0824-2206000', 'Dental, Pediatrics, Oncology, General Medicine', 4);
INSERT INTO HOSPITALS VALUES(5, 'Father Muller Medical College Hospital', 'Kankanady, Mangalore', 'Multi-speciality', '0824-2238000', 'ENT, Psychiatry, Orthopedics', 5);
INSERT INTO HOSPITALS VALUES(6, 'Indiana Hospital & Heart Institute', 'Pumpwell, Mangalore', 'Cardiac Specialty', '0824-2880880', 'Cardiology, Cardiac Surgery', 4);
INSERT INTO HOSPITALS VALUES(7, 'Unity Hospital', 'Falnir, Mangalore', 'Multi-speciality', '0824-4245555', 'General Surgery, Internal Medicine', 3);
INSERT INTO HOSPITALS VALUES(8, 'Colaco Hospital', 'Bendoor, Mangalore', 'General', '06364932400', 'General Medicine, Minor Surgery', 3);
INSERT INTO HOSPITALS VALUES(9, 'Highland Hospital', 'Falnir, Mangalore', 'General', '0824-4235555', 'General Medicine, Diagnostics', 3);
INSERT INTO HOSPITALS VALUES(10, 'City Hospital', 'Mallikatte, Mangalore', 'General', '0824-2217901', 'General Medicine, Emergency Care', 3);
INSERT INTO HOSPITALS VALUES(11, 'Wenlock District Hospital', 'Hampankatta, Mangalore', 'General', '0824-2413208', 'Emergency, General Medicine', 4);
INSERT INTO HOSPITALS VALUES(12, 'Lady Goschen Hospital', 'Hampankatta, Mangalore', 'Women & Child Care', '0824-2445611', 'Maternity, Pediatrics', 4);
INSERT INTO HOSPITALS VALUES(13, 'Government Lady Goschen Maternity Hospital', 'Hampankatta, Mangalore', 'Maternity', '9845105181', 'Pregnancy Care, Delivery', 4);
INSERT INTO HOSPITALS VALUES(14, 'District Government Hospital Ullal', 'Ullal, Mangalore', 'General', '0824-2465692', 'General Medicine, Emergency', 3);
INSERT INTO HOSPITALS VALUES(15, 'Urban Primary Health Centre Surathkal', 'Surathkal, Mangalore', 'Primary Care', '9448267139', 'Basic Healthcare, Vaccination', 3);

CREATE TABLE LOCATIONS (
    city VARCHAR(50),
    locaddress VARCHAR(100),
    pincode INT,
    landmark VARCHAR(100)
);

INSERT INTO LOCATIONS VALUES ('Udupi', 'Ajjarkad', 576101, 'District Government Hospital Udupi');
INSERT INTO LOCATIONS VALUES ('Udupi', 'Karkala Town', 574104, 'Government Hospital Karkala');
INSERT INTO LOCATIONS VALUES ('Udupi', 'Kundapura Town', 576201, 'Government Hospital Kundapura');
INSERT INTO LOCATIONS VALUES ('Udupi', 'Ajekar', 574101, 'Ajekar Primary Health Centre');
INSERT INTO LOCATIONS VALUES ('Udupi', 'Avarse', 576108, 'Avarse Primary Health Centre');
INSERT INTO LOCATIONS VALUES ('Udupi', 'Manipal', 576104, 'Kasturba Hospital Manipal');
INSERT INTO LOCATIONS VALUES ('Udupi', 'Court Road', 576101, 'Dr TMA Pai Hospital');
INSERT INTO LOCATIONS VALUES ('Udupi', 'KSRTC Bus Stand Road', 576101, 'Adarsha Hospital');
INSERT INTO LOCATIONS VALUES ('Udupi', 'Brahmagiri', 576101, 'New City Hospital');
INSERT INTO LOCATIONS VALUES ('Udupi', 'Santhekatte', 576105, 'Hi-Tech Medicare Hospital');
INSERT INTO LOCATIONS VALUES ('Udupi', 'Udupi City', 576101, 'Mitra Hospital');
INSERT INTO LOCATIONS VALUES ('Mangalore', 'Attavar', 575001, 'KMC Hospital Attavar');
INSERT INTO LOCATIONS VALUES ('Mangalore', 'Jyothi Circle', 575001, 'KMC Hospital Ambedkar Circle');
INSERT INTO LOCATIONS VALUES ('Mangalore', 'Kuntikana', 575004, 'AJ Hospital & Research Centre');
INSERT INTO LOCATIONS VALUES ('Mangalore', 'Deralakatte', 575018, 'Yenepoya Medical College Hospital');
INSERT INTO LOCATIONS VALUES ('Mangalore', 'Kankanady', 575002, 'Father Muller Medical College Hospital');
INSERT INTO LOCATIONS VALUES ('Mangalore', 'Pumpwell', 575002, 'Indiana Hospital & Heart Institute');
INSERT INTO LOCATIONS VALUES ('Mangalore', 'Falnir', 575001, 'Unity Hospital');
INSERT INTO LOCATIONS VALUES ('Mangalore', 'Bendoor', 575002, 'Colaco Hospital');
INSERT INTO LOCATIONS VALUES ('Mangalore', 'Falnir', 575001, 'Highland Hospital');
INSERT INTO LOCATIONS VALUES ('Mangalore', 'Hampankatta', 575001, 'City Hospital');
INSERT INTO LOCATIONS VALUES ('Mangalore', 'Hampankatta', 575001, 'Wenlock District Hospital');
INSERT INTO LOCATIONS VALUES ('Mangalore', 'Hampankatta', 575001, 'Lady Goschen Hospital');
INSERT INTO LOCATIONS VALUES ('Mangalore', 'Hampankatta', 575001, 'Govt Lady Goschen Maternity Hospital');
INSERT INTO LOCATIONS VALUES ('Mangalore', 'Ullal', 575020, 'District Government Hospital Ullal');
INSERT INTO LOCATIONS VALUES ('Mangalore', 'Surathkal', 575014, 'Urban Primary Health Centre Surathkal');

CREATE TABLE DETAILS (
    hospital_id INT PRIMARY KEY,
    hospital_name VARCHAR(100),
    hospital_type VARCHAR(50),
    number_of_beds INT,
    number_of_ambulances INT,
    timings VARCHAR(100),
    modes_of_payment VARCHAR(100),
    contact_details VARCHAR(100)
);

INSERT INTO DETAILS VALUES (201, 'District Government Hospital Udupi', 'Government', 350, 12, '24/7', 'Free, Government Schemes', '0820-6000001');
INSERT INTO DETAILS VALUES (202, 'Government Hospital Karkala', 'Government', 150, 6, '24/7', 'Free, Government Schemes', '0820-6000002');
INSERT INTO DETAILS VALUES (203, 'Government Hospital Kundapura', 'Government', 200, 8, '24/7', 'Free, Government Schemes', '0820-6000003');
INSERT INTO DETAILS VALUES (204, 'Ajekar Primary Health Centre', 'Government', 30, 2, '8 AM - 4 PM', 'Free', '0820-6000004');
INSERT INTO DETAILS VALUES (205, 'Avarse Primary Health Centre', 'Government', 25, 1, '8 AM - 4 PM', 'Free', '0820-6000005');
INSERT INTO DETAILS VALUES (206, 'Kasturba Hospital Manipal', 'Private', 2000, 40, '24/7', 'Cash, Card, UPI, Insurance', '0820-6000006');
INSERT INTO DETAILS VALUES (207, 'Dr TMA Pai Hospital', 'Private', 300, 10, '24/7', 'Cash, Card, Insurance', '0820-6000007');
INSERT INTO DETAILS VALUES (208, 'Adarsha Hospital', 'Private', 120, 5, '24/7', 'Cash, Card, UPI', '0820-6000008');
INSERT INTO DETAILS VALUES (209, 'New City Hospital', 'Private', 80, 3, '24/7', 'Cash, Card', '0820-6000009');
INSERT INTO DETAILS VALUES (210, 'Hi-Tech Medicare Hospital', 'Private', 100, 4, '24/7', 'Cash, Card, UPI', '0820-6000010');
INSERT INTO DETAILS VALUES (211, 'Mitra Hospital', 'Private', 70, 3, '24/7', 'Cash, UPI', '0820-6000011');
INSERT INTO DETAILS VALUES (1, 'KMC Hospital Attavar', 'Private', 500, 20, '24/7', 'Cash, Card, UPI, Insurance', '0824-2285000');
INSERT INTO DETAILS VALUES (2, 'KMC Hospital Ambedkar Circle', 'Private', 300, 15, '24/7', 'Cash, Card, UPI', '0824-2285001');
INSERT INTO DETAILS VALUES (3, 'AJ Hospital & Research Centre', 'Private', 400, 18, '24/7', 'Cash, Card, Insurance', '0824-2225533');
INSERT INTO DETAILS VALUES (4, 'Yenepoya Medical College Hospital', 'Private', 350, 12, '24/7', 'Cash, UPI, Insurance', '0824-2206000');
INSERT INTO DETAILS VALUES (5, 'Father Muller Medical College Hospital', 'Charitable', 600, 22, '24/7', 'Cash, Card, Insurance', '0824-2238000');
INSERT INTO DETAILS VALUES (6, 'Indiana Hospital & Heart Institute', 'Private', 200, 10, '24/7', 'Cash, Card, Insurance', '0824-2880880');
INSERT INTO DETAILS VALUES (7, 'Unity Hospital', 'Private', 150, 8, '24/7', 'Cash, Card', '0824-4245555');
INSERT INTO DETAILS VALUES (8, 'Colaco Hospital', 'Private', 100, 5, '8 AM - 9 PM', 'Cash, UPI', '06364932400');
INSERT INTO DETAILS VALUES (9, 'Highland Hospital', 'Private', 120, 6, '8 AM - 10 PM', 'Cash, UPI', '0824-4235555');
INSERT INTO DETAILS VALUES (10, 'City Hospital', 'Private', 90, 4, '24/7', 'Cash, Card', '0824-2217901');
INSERT INTO DETAILS VALUES (11, 'Wenlock District Hospital', 'Government', 1000, 30, '24/7', 'Free, Government Schemes', '0824-2413208');
INSERT INTO DETAILS VALUES (12, 'Lady Goschen Hospital', 'Government', 500, 15, '24/7', 'Free, Government Schemes', '0824-2445611');
INSERT INTO DETAILS VALUES (13, 'Government Lady Goschen Maternity Hospital', 'Government', 300, 10, '24/7', 'Free, Government Schemes', '9845105181');
INSERT INTO DETAILS VALUES (14, 'District Government Hospital Ullal', 'Government', 200, 8, '24/7', 'Free, Government Schemes', '0824-2465692');
INSERT INTO DETAILS VALUES (15, 'Urban Primary Health Centre Surathkal', 'Government', 50, 2, '8 AM - 4 PM', 'Free', '9448267139');

CREATE TABLE DOCTORS (
    doc_id INT PRIMARY KEY,
    name VARCHAR(100),
    experience INT,
    speciality VARCHAR(100),
    consultation_fee DECIMAL(10,2),
    review VARCHAR(100),
    timings VARCHAR(100),
    contact VARCHAR(50),
    hospital_id INT
);

INSERT INTO DOCTORS VALUES (101, 'Dr. Survesh Kumar Laxman Halakatti', 16, 'General Physician', 200.00, 'Experienced physician', '9 AM - 12 PM', 'survesh@demo.com', 206);
INSERT INTO DOCTORS VALUES (102, 'Dr. Raghurama Nayak', 24, 'General Physician (Diabetology)', 300.00, 'Highly trusted doctor', '10 AM - 1 PM', 'nayak@demo.com', 206);
INSERT INTO DOCTORS VALUES (103, 'Dr. Seema N Shetty', 29, 'General Physician', 0.00, 'Senior physician at reputed hospital', '9 AM - 1 PM', 'seema@demo.com', 201);
INSERT INTO DOCTORS VALUES (104, 'Dr. Padma V Shetty', 28, 'General Physician', 0.00, 'Well experienced doctor', '10 AM - 2 PM', 'padma@demo.com', 201);
INSERT INTO DOCTORS VALUES (105, 'Dr. Pradeep Vernekar', 32, 'General Physician', 200.00, 'Highly experienced', '9 AM - 12 PM', 'pradeep@demo.com', 207);
INSERT INTO DOCTORS VALUES (106, 'Dr. Salman Sabir', 1, 'General Physician', 200.00, 'Young and emerging doctor', '5 PM - 8 PM', 'salman@demo.com', 208);
INSERT INTO DOCTORS VALUES (107, 'Dr. Shah Hitesh Hasmukhlal', 11, 'General Physician', 0.00, 'Practicing at KMC Manipal', '10 AM - 1 PM', 'hitesh@demo.com', 206);
INSERT INTO DOCTORS VALUES (108, 'Dr. Rajalakshmi', 25, 'General Physician', 200.00, 'Trusted family doctor', '9 AM - 12 PM', 'rajalakshmi@demo.com', 209);
INSERT INTO DOCTORS VALUES (109, 'Dr. Kiran Kumar N', 23, 'General Physician', 300.00, 'Good patient satisfaction', '10 AM - 1 PM', 'kiran@demo.com', 210);
INSERT INTO DOCTORS VALUES (110, 'Dr. Sripathi H', 30, 'Dermatologist', 200.00, 'Top skin specialist', '11 AM - 2 PM', 'sripathi@demo.com', 206);
INSERT INTO DOCTORS VALUES (111, 'Dr. Vivek Hoskeri', 10, 'Gynecologist', 100.00, 'Specialist in women health', '10 AM - 1 PM', 'vivek@demo.com', 207);
INSERT INTO DOCTORS VALUES (112, 'Dr. Santosh Manjunath', 14, 'Orthopedics', 250.00, 'Orthopedic specialist', '9 AM - 12 PM', 'santosh@demo.com', 208);
INSERT INTO DOCTORS VALUES (113, 'Dr. Muralidhar Patil', 16, 'ENT Specialist', 0.00, 'Experienced ENT doctor', '10 AM - 1 PM', 'muralidhar@demo.com', 201);
INSERT INTO DOCTORS VALUES (114, 'Dr. Keerthan Upadhya', 8, 'General Surgeon', 500.00, 'Surgeon at mission hospital', '11 AM - 2 PM', 'keerthan@demo.com', 207);
INSERT INTO DOCTORS VALUES (115, 'Dr. Sheeba Sana Muneer', 8, 'Dentist', 50.00, 'Affordable dental care', '10 AM - 5 PM', 'sheeba@demo.com', 211);
INSERT INTO DOCTORS VALUES (116, 'Dr. Harish Bhat', 18, 'General Physician', 250.00, 'Experienced and reliable doctor', '9 AM - 12 PM', 'harish@demo.com', 209);
INSERT INTO DOCTORS VALUES (117, 'Dr. Umesh Nayak', 22, 'General Physician', 300.00, 'Well-known for accurate diagnosis', '10 AM - 1 PM', 'umesh@demo.com', 210);
INSERT INTO DOCTORS VALUES (118, 'Dr. Anupama Shenoy', 15, 'Gynecologist', 400.00, 'Trusted women health specialist', '11 AM - 2 PM', 'anupama@demo.com', 211);
INSERT INTO DOCTORS VALUES (11, 'Dr. R C Sahoo', 46, 'General Physician', 550.00, 'Experienced physician', '9 AM - 12 PM', 'rcsahoo@demo.com', 2);
INSERT INTO DOCTORS VALUES (12, 'Dr. Yogeesh D Kamat', 24, 'Orthopedics', 450.00, 'Highly rated specialist', '10 AM - 1 PM', 'kamat@demo.com', 2);
INSERT INTO DOCTORS VALUES (13, 'Dr. Sandeep Gopal Krishna N R', 34, 'Gastroenterologist', 550.00, 'Top gastro specialist', '9 AM - 11 AM', 'sandeep@demo.com', 2);
INSERT INTO DOCTORS VALUES (14, 'Dr. Z K Misri', 30, 'General Physician', 450.00, 'Trusted doctor', '11 AM - 2 PM', 'misri@demo.com', 2);
INSERT INTO DOCTORS VALUES (15, 'Dr. Maneesh Rai', 19, 'General Physician', 450.00, 'Consistent satisfaction', '9 AM - 12 PM', 'rai@demo.com', 2);
INSERT INTO DOCTORS VALUES (16, 'Dr. Basavaprabhu A', 22, 'General Physician', 500.00, 'Reliable and experienced', '10 AM - 1 PM', 'basava@demo.com', 2);
INSERT INTO DOCTORS VALUES (17, 'Dr. Floyd Vernon Dsouza', 13, 'General Physician', 200.00, 'Affordable care', '5 PM - 8 PM', 'floyd@demo.com', 7);
INSERT INTO DOCTORS VALUES (18, 'Dr. Sapna Guddappa Goni', 35, 'Infertility Specialist', 800.00, 'Highly experienced', '10 AM - 2 PM', 'sapna@demo.com', 3);
INSERT INTO DOCTORS VALUES (19, 'Dr. Gaurav Gujarathi', 21, 'Gynecologist', 800.00, 'Well-known gynecologist', '11 AM - 3 PM', 'gaurav@demo.com', 3);
INSERT INTO DOCTORS VALUES (20, 'Dr. Susan Mani T', 27, 'Gynecologist', 800.00, 'Experienced in women health', '9 AM - 1 PM', 'susan@demo.com', 3);
INSERT INTO DOCTORS VALUES (21, 'Dr. Kashinath Nayak', 22, 'Dermatology', 400.00, 'Experienced skin specialist', '5 PM - 7 PM', 'kashinath@demo.com', 2);
INSERT INTO DOCTORS VALUES (22, 'Dr. Pramod Kumar', 37, 'Dermatology', 400.00, 'Senior dermatologist', '9 AM - 11 AM', 'pramod@demo.com', 2);
INSERT INTO DOCTORS VALUES (23, 'Dr. Prashanth B', 20, 'Hematology', 450.00, 'Specialist in blood disorders', '9 AM - 12 PM', 'prashanth@demo.com', 2);
INSERT INTO DOCTORS VALUES (24, 'Dr. B Vishwanath Tantry', 25, 'Gastroenterology', 550.00, 'Well-known gastro expert', '11 AM - 2 PM', 'tantry@demo.com', 2);
INSERT INTO DOCTORS VALUES (25, 'Dr. Sajjan Shenoy', 17, 'Rheumatology', 550.00, 'Autoimmune specialist', '9 AM - 11 AM', 'sajjan@demo.com', 2);
INSERT INTO DOCTORS VALUES (26, 'Dr. Suresh Shenoy', 26, 'Gastroenterology', 550.00, 'Highly experienced', '10 AM - 2 PM', 'suresh@demo.com', 2);
INSERT INTO DOCTORS VALUES (27, 'Dr. M Panduranga Kamath', 25, 'ENT', 400.00, 'Trusted ENT specialist', '9 AM - 11:30 AM', 'panduranga@demo.com', 2);
INSERT INTO DOCTORS VALUES (28, 'Dr. Harish Raghavan', 31, 'Cardiothoracic Surgery', 450.00, 'Expert heart surgeon', '12 PM - 2 PM', 'harish@demo.com', 2);
INSERT INTO DOCTORS VALUES (29, 'Dr. Saurabh Rai', 10, 'Neurology', 500.00, 'Skilled neurologist', '12 PM - 1 PM', 'saurabh@demo.com', 3);
INSERT INTO DOCTORS VALUES (30, 'Dr. Suresh B V', 25, 'Neurology', 500.00, 'Highly reputed neurologist', '11:30 AM - 1 PM', 'sureshbv@demo.com', 3);
INSERT INTO DOCTORS VALUES (31, 'Dr. Manjunath B V', 37, 'General Medicine', 500.00, 'Very experienced physician', '9:30 AM - 11 AM', 'manjunath@demo.com', 3);
INSERT INTO DOCTORS VALUES (32, 'Dr. Sushanth Kumar', 32, 'Nephrology', 400.00, 'Kidney specialist', '8 AM - 9 AM', 'sushanth@demo.com', 3);
INSERT INTO DOCTORS VALUES (33, 'Dr. Dheeraj', 20, 'Orthopedics', 350.00, 'Orthopedic surgeon', '9:30 AM - 11:30 AM', 'dheeraj@demo.com', 3);
INSERT INTO DOCTORS VALUES (34, 'Dr. Prem Alva K B', 15, 'Pediatrics', 400.00, 'Child specialist', '9:30 AM - 11:30 AM', 'prem@demo.com', 3);
INSERT INTO DOCTORS VALUES (35, 'Dr. Vrinda Shetty', 29, 'Gynecology', 500.00, 'Highly rated gynecologist', '10:30 AM - 12:30 PM', 'vrinda@demo.com', 3);

SELECT * FROM USERS;
SELECT * FROM ADMIN;
SELECT * FROM HOSPITALS;
SELECT * FROM LOCATIONS;
SELECT * FROM DETAILS;
SELECT * FROM DOCTORS;

IF OBJECT_ID('Dashboard_Hospitals', 'V') IS NOT NULL
    DROP VIEW Dashboard_Hospitals;
GO

CREATE VIEW Dashboard_Hospitals AS
SELECT 
    h.hospital_id,
    h.hospital_name,
    h.hospital_loc,
    h.specialisation,
    h.contact,
    h.procedures,
    h.reviews,
    d.timings,
    d.hospital_type
FROM HOSPITALS h
LEFT JOIN DETAILS d ON h.hospital_id = d.hospital_id;
GO