const express = require('express');
const db = require('../config/database');
const { authenticateToken, authorize } = require('../middleware/auth');
const router = express.Router();

// Get all visitors
router.get('/', authenticateToken, authorize(['admin', 'manager', 'security']), async (req, res) => {
    try {
        const [rows] = await db.execute(`
            SELECT v.*, a.building_address
            FROM VISITORS v
            LEFT JOIN APARTMENTS a ON v.apartment_id = a.apartment_id
            ORDER BY v.visit_date DESC, v.entry_time DESC
        `);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Register new visitor
router.post('/', authenticateToken, authorize(['manager', 'security']), async (req, res) => {
    try {
        const { name, phone_no, visit_date, entry_time, purpose_of_visit, apartment_id } = req.body;
        
        const [result] = await db.execute(
            'INSERT INTO VISITORS (name, phone_no, visit_date, entry_time, purpose_of_visit, apartment_id) VALUES (?, ?, ?, ?, ?, ?)',
            [name, phone_no, visit_date, entry_time, purpose_of_visit, apartment_id]
        );

        res.status(201).json({
            message: 'Visitor registered successfully',
            visitor_id: result.insertId
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Update visitor exit time
router.put('/:id/exit', authenticateToken, authorize(['manager', 'security']), async (req, res) => {
    try {
        const { id } = req.params;
        const { exit_time } = req.body;
        
        await db.execute(
            'UPDATE VISITORS SET exit_time = ? WHERE visitor_id = ?',
            [exit_time, id]
        );

        res.json({ message: 'Visitor exit time updated successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

module.exports = router;