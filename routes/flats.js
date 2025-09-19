const express = require('express');
const db = require('../config/database');
const { authenticateToken, authorize } = require('../middleware/auth');
const router = express.Router();

// Get all flats
router.get('/', authenticateToken, async (req, res) => {
    try {
        const [rows] = await db.execute(`
            SELECT f.*, a.building_address, t.name as tenant_name
            FROM FLATS f
            LEFT JOIN APARTMENTS a ON f.apartment_id = a.apartment_id
            LEFT JOIN TENANTS t ON f.flat_id = t.flat_id
        `);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Create new flat (Admin only)
router.post('/', authenticateToken, authorize(['admin']), async (req, res) => {
    try {
        const { floor_no, status, apartment_id } = req.body;
        
        const [result] = await db.execute(
            'INSERT INTO FLATS (floor_no, status, apartment_id) VALUES (?, ?, ?)',
            [floor_no, status, apartment_id]
        );

        res.status(201).json({
            message: 'Flat created successfully',
            flat_id: result.insertId
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Update flat status (Admin and Manager)
router.put('/:id', authenticateToken, authorize(['admin', 'manager']), async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        
        await db.execute(
            'UPDATE FLATS SET status = ? WHERE flat_id = ?',
            [status, id]
        );

        res.json({ message: 'Flat status updated successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Delete flat (Admin only)
router.delete('/:id', authenticateToken, authorize(['admin']), async (req, res) => {
    try {
        const { id } = req.params;
        
        await db.execute('DELETE FROM FLATS WHERE flat_id = ?', [id]);
        res.json({ message: 'Flat deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

module.exports = router;