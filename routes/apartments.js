const express = require('express');
const db = require('../config/database');
const { authenticateToken, authorize } = require('../middleware/auth');
const router = express.Router();

// Get all apartments
router.get('/', authenticateToken, async (req, res) => {
    try {
        const [rows] = await db.execute('SELECT * FROM APARTMENTS');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Create new apartment (Admin only)
router.post('/', authenticateToken, authorize(['admin']), async (req, res) => {
    try {
        const { building_address, flat_numbers } = req.body;
        
        const [result] = await db.execute(
            'INSERT INTO APARTMENTS (building_address, flat_numbers) VALUES (?, ?)',
            [building_address, flat_numbers]
        );

        res.status(201).json({
            message: 'Apartment created successfully',
            apartment_id: result.insertId
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Update apartment (Admin only)
router.put('/:id', authenticateToken, authorize(['admin']), async (req, res) => {
    try {
        const { id } = req.params;
        const { building_address, flat_numbers } = req.body;
        
        await db.execute(
            'UPDATE APARTMENTS SET building_address = ?, flat_numbers = ? WHERE apartment_id = ?',
            [building_address, flat_numbers, id]
        );

        res.json({ message: 'Apartment updated successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Delete apartment (Admin only)
router.delete('/:id', authenticateToken, authorize(['admin']), async (req, res) => {
    try {
        const { id } = req.params;
        
        await db.execute('DELETE FROM APARTMENTS WHERE apartment_id = ?', [id]);
        res.json({ message: 'Apartment deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

module.exports = router;