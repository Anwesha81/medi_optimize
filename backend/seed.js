const sql = require('mssql');

const config = {
    user: 'sa',
    password: 'talish',
    server: '127.0.0.1',
    database: 'Medi_optimise',
    options: {
        instanceName: 'SQLEXPRESS',
        trustServerCertificate: true,
        encrypt: true
    }
};

const seedQuery = `
-- Fix Columns
ALTER TABLE HOSPITALS ALTER COLUMN contact VARCHAR(50);
ALTER TABLE LOCATIONS ALTER COLUMN landmark VARCHAR(100);
ALTER TABLE LOCATIONS ALTER COLUMN locaddress VARCHAR(100);

-- Clear existing data just in case
DELETE FROM HOSPITALS;

-- Insert Hospitals
INSERT INTO HOSPITALS VALUES (201, 'District Government Hospital Udupi', 'Ajjarkad, Udupi', 'General', '94498 27833 ', 'Emergency, General Medicine', 4);
INSERT INTO HOSPITALS VALUES (202, 'Government Hospital Karkala', 'Karkala, Udupi', 'General', ' 82582 30204 ', 'General Medicine, Surgery', 3);
INSERT INTO HOSPITALS VALUES (203, 'Government Hospital Kundapura', 'Kundapura, Udupi', 'General', '9876700003', 'General Medicine, Emergency', 3);
INSERT INTO HOSPITALS VALUES (204, 'Ajekar Primary Health Centre', 'Ajekar, Udupi', 'Primary Care', '9876700004', 'Basic Healthcare, Vaccination', 3);
INSERT INTO HOSPITALS VALUES (205, 'Avarse Primary Health Centre', 'Avarse, Udupi', 'Primary Care', '9876700005', 'Basic Healthcare, Maternal Care', 3);
INSERT INTO HOSPITALS VALUES (206, 'Kasturba Hospital Manipal', 'Manipal, Udupi', 'Multi-speciality', ' 0820 257 1967 ', 'Cardiology, Neurology, Orthopedics', 5);
INSERT INTO HOSPITALS VALUES (207, 'Dr TMA Pai Hospital', 'Udupi Town', 'Multi-speciality', '0820 252 6501 ', 'General Medicine, Pediatrics, Surgery', 4);
INSERT INTO HOSPITALS VALUES (208, 'Adarsha Hospital', 'Udupi Town', 'Multi-speciality', '096633 30864 ', 'Orthopedics, General Surgery', 4);
INSERT INTO HOSPITALS VALUES (209, 'New City Hospital', 'Udupi Town', 'General', ' 0820 259 3132 ', 'General Medicine, Diagnostics', 4);
INSERT INTO HOSPITALS VALUES (210, 'Hi-Tech Medicare Hospital', 'Udupi', 'Multi-speciality', ' 0820 253 3332 ', 'Emergency Care, General Medicine', 3);
INSERT INTO HOSPITALS VALUES (211, 'Mitra Hospital', 'Udupi', 'General', ' 0820 252 0828 ', 'General Medicine, Diagnostics', 3);

-- Mangalore Hospitals
INSERT INTO HOSPITALS VALUES(1, 'KMC Hospital Attavar', 'Attavar, Mangalore', 'Multi-speciality', '0824 228 5000', 'Cardiology, Neurology, Orthopedics, Oncology', 5);
INSERT INTO HOSPITALS VALUES(2, 'KMC Hospital Ambedkar Circle', 'Jyothi Circle, Mangalore', 'Multi-speciality', '1800 102 4647', 'General Medicine, Surgery, ICU', 4);
INSERT INTO HOSPITALS VALUES(3, 'AJ Hospital & Research Centre', 'Kuntikana, Mangalore', 'Multi-speciality', '0824 222 5533', 'Oncology, Cardiology, Nephrology', 4);
INSERT INTO HOSPITALS VALUES(4, 'Yenepoya Medical College Hospital', 'Deralakatte, Mangalore', 'Multi-speciality', '0824 220 6000', 'Dental, Pediatrics, Oncology, General Medicine', 4);
INSERT INTO HOSPITALS VALUES(5, 'Father Muller Medical College Hospital', 'Kankanady, Mangalore', 'Multi-speciality', '0824 223 8000', 'ENT, Psychiatry, Orthopedics', 5);
INSERT INTO HOSPITALS VALUES(6, 'Indiana Hospital & Heart Institute', 'Pumpwell, Mangalore', 'Cardiac Specialty', '0824 288 0880', 'Cardiology, Cardiac Surgery', 4);
INSERT INTO HOSPITALS VALUES(7, 'Unity Hospital', 'Falnir, Mangalore', 'Multi-speciality', '0824 424 5555', 'General Surgery, Internal Medicine', 3);
INSERT INTO HOSPITALS VALUES(8, 'Colaco Hospital', 'Bendoor, Mangalore', 'General', '063649 32400', 'General Medicine, Minor Surgery', 3);
INSERT INTO HOSPITALS VALUES(9, 'Highland Hospital', 'Falnir, Mangalore', 'General', '0824 423 5555', 'General Medicine, Diagnostics', 3);
INSERT INTO HOSPITALS VALUES(10, 'City Hospital', 'Mallikatte, Mangalore', 'General', '0824 221 7901', 'General Medicine, Emergency Care', 3);
INSERT INTO HOSPITALS VALUES(11, 'Wenlock District Hospital', 'Hampankatta, Mangalore', 'General', '0824 241 3208', 'Emergency, General Medicine', 4);
INSERT INTO HOSPITALS VALUES(12, 'Lady Goschen Hospital', 'Hampankatta, Mangalore', 'Women & Child Care', '0824 244 5611', 'Maternity, Pediatrics', 4);
INSERT INTO HOSPITALS VALUES(13, 'Government Lady Goschen Maternity Hospital', 'Hampankatta, Mangalore', 'Maternity', '9845105181', 'Pregnancy Care, Delivery', 4);
INSERT INTO HOSPITALS VALUES(14, 'District Government Hospital Ullal', 'Ullal, Mangalore', 'General', '0824 246 5692', 'General Medicine, Emergency', 3);
INSERT INTO HOSPITALS VALUES(15, 'Urban Primary Health Centre Surathkal', 'Surathkal, Mangalore', 'Primary Care', '9448267139', 'Basic Healthcare, Vaccination', 3);
`;

sql.connect(config).then(pool => {
    console.log("Connected to MSSQL! Running updates...");
    return pool.request().query(seedQuery);
}).then(result => {
    console.log("✅ Success! Hospitals inserted successfully.");
    process.exit(0);
}).catch(err => {
    console.error("❌ Database Error:", err.message);
    process.exit(1);
});
