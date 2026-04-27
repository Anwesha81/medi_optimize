
const sql = require('mssql');
const express = require('express');
const cors = require('cors');
const sgMail = require('@sendgrid/mail');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

sgMail.setApiKey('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');

const config = {
    user: 'sa',
    password: 'colaco',
    server: 'localhost\\SQLEXPRESS',
    database: 'Medi_optimise50',
    options: {
        trustServerCertificate: true,
        encrypt: false
    }
};

// Connection Pool logic
const poolPromise = new sql.ConnectionPool(config)
    .connect()
    .then(pool => {
        console.log('✅ Connected to MSSQL Successfully');
        return pool;
    })
    .catch(err => {
        console.error('❌ Database Connection Failed! Details:', err.message);
    });

let otpStore = {};

app.post('/api/send-otp', async (req, res) => {
    const { email } = req.body;
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    otpStore[email] = otp;

    try {
        await sgMail.send({
            to: email,
            from: 'nnm24cs301@nmamit.in',
            subject: 'Your MediOptimise OTP',
            text: `Your OTP for MediOptimise is: ${otp}. This code is valid for 10 minutes.`
        });
        res.status(200).json({ message: "OTP sent" });
    } catch (error) {
        res.status(500).json({ message: "Mail Error" });
    }
});

app.post('/api/register', async (req, res) => {
    const { name, email, password, otp } = req.body;

    if (otpStore[email] !== otp) {
        return res.status(400).json({ message: "Invalid OTP" });
    }

    try {
        const pool = await poolPromise;
        if (!pool) return res.status(500).json({ message: "Database connection not ready" });

        await pool.request()
            .input('name', sql.VarChar, name)
            .input('email', sql.VarChar, email)
            .input('password', sql.VarChar, password)
            .query('INSERT INTO USERS (user_name, user_email, user_password) VALUES (@name, @email, @password)');

        delete otpStore[email];
        res.status(201).json({ message: "Registration successful" });
    } catch (error) {
        console.error("SQL Error:", error.message);
        res.status(500).json({ message: error.message.includes("UNIQUE") ? "Email already exists" : "Database Error" });
    }
});

app.post('/api/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const pool = await poolPromise;
        if (!pool) return res.status(500).json({ message: "Database connection not ready" });

        const result = await pool.request()
            .input('email', sql.VarChar, email)
            .input('password', sql.VarChar, password)
            .query('SELECT * FROM USERS WHERE user_email=@email AND user_password=@password');

        if (result.recordset.length > 0) {
            res.status(200).json({ message: "Login successful", user: result.recordset[0] });
        } else {
            res.status(401).json({ message: "Invalid credentials" });
        }
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
app.get('/api/hospitals', async (req, res) => {
    try {
        const result = await sql.query("SELECT * FROM Dashboard_Hospitals");
        res.json(result.recordset);
    } catch (err) {
        res.status(500).send(err.message);
    }
});