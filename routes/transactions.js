const express = require('express');
const db = require('../config/database');
const { authenticateToken, authorize } = require('../middleware/auth');
const router = express.Router();

// Get all transactions
router.get('/', authenticateToken, authorize(['admin', 'manager', 'tenant']), async (req, res) => {
    try {
        let query = `
            SELECT tr.*, t.name as tenant_name, t.email
            FROM TRANSACTIONS tr
            LEFT JOIN TENANTS t ON tr.tenant_id = t.tenant_id
        `;
        let params = [];

        // If tenant, only show their transactions
        if (req.user.role === 'tenant') {
            query += ' WHERE tr.tenant_id = ?';
            params.push(req.user.id);
        }

        query += ' ORDER BY tr.payment_date DESC';

        const [rows] = await db.execute(query, params);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Create new transaction
router.post('/', authenticateToken, authorize(['admin', 'manager']), async (req, res) => {
    try {
        const { amount_paid, tenant_id, payment_date, mode_of_payment, description } = req.body;
        
        const [result] = await db.execute(
            'INSERT INTO TRANSACTIONS (amount_paid, tenant_id, payment_date, mode_of_payment, description) VALUES (?, ?, ?, ?, ?)',
            [amount_paid, tenant_id, payment_date, mode_of_payment, description]
        );

        res.status(201).json({
            message: 'Transaction created successfully',
            transaction_id: result.insertId
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

module.exports = router;