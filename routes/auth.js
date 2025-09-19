const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/database');
const router = express.Router();

// Staff Login
router.post('/staff/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        
        const [rows] = await db.execute(
            'SELECT * FROM STAFFS WHERE email = ?',
            [email]
        );

        if (rows.length === 0) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const staff = rows[0];
        const validPassword = await bcrypt.compare(password, staff.password);

        if (!validPassword) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const token = jwt.sign(
            { 
                id: staff.staff_id, 
                email: staff.email, 
                role: staff.role,
                name: staff.name 
            },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.json({
            token,
            user: {
                id: staff.staff_id,
                name: staff.name,
                email: staff.email,
                role: staff.role
            }
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Tenant Login
router.post('/tenant/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        
        const [rows] = await db.execute(
            'SELECT * FROM TENANTS WHERE email = ?',
            [email]
        );

        if (rows.length === 0) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const tenant = rows[0];
        const validPassword = await bcrypt.compare(password, tenant.password);

        if (!validPassword) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const token = jwt.sign(
            { 
                id: tenant.tenant_id, 
                email: tenant.email, 
                role: 'tenant',
                name: tenant.name 
            },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.json({
            token,
            user: {
                id: tenant.tenant_id,
                name: tenant.name,
                email: tenant.email,
                role: 'tenant'
            }
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

module.exports = router;