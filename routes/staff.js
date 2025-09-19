const express = require('express');
const bcrypt = require('bcryptjs');
const db = require('../config/database');
const { authenticateToken, authorize } = require('../middleware/auth');
const router = express.Router();

// Get all staff (Admin only)
router.get('/', authenticateToken, authorize(['admin']), async (req, res) => {
    try {
        const [rows] = await db.execute(`
            SELECT s.*, a.building_address 
            FROM STAFFS s
            LEFT JOIN APARTMENTS a ON s.apartment_id = a.apartment_id
            WHERE s.role != 'admin'
        `);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Create new staff member (Admin only)
router.post('/', authenticateToken, authorize(['admin']), async (req, res) => {
    try {
        const { name, role, email, password, apartment_id } = req.body;
        
        const hashedPassword = await bcrypt.hash(password, 10);
        
        const [result] = await db.execute(
            'INSERT INTO STAFFS (name, role, email, password, apartment_id) VALUES (?, ?, ?, ?, ?)',
            [name, role, email, hashedPassword, apartment_id]
        );

        res.status(201).json({
            message: 'Staff member created successfully',
            staff_id: result.insertId
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Update staff member (Admin only)
router.put('/:id', authenticateToken, authorize(['admin']), async (req, res) => {
    try {
        const { id } = req.params;
        const { name, role, email } = req.body;
        
        await db.execute(
            'UPDATE STAFFS SET name = ?, role = ?, email = ? WHERE staff_id = ?',
            [name, role, email, id]
        );

        res.json({ message: 'Staff member updated successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Delete staff member (Admin only)
router.delete('/:id', authenticateToken, authorize(['admin']), async (req, res) => {
    try {
        const { id } = req.params;
        
        await db.execute('DELETE FROM STAFFS WHERE staff_id = ?', [id]);
        res.json({ message: 'Staff member deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

module.exports = router;