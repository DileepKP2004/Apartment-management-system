const express = require('express');
const db = require('../config/database');
const { authenticateToken, authorize } = require('../middleware/auth');
const router = express.Router();

// Get all parking slots
router.get('/', authenticateToken, authorize(['admin', 'security']), async (req, res) => {
    try {
        const [rows] = await db.execute(`
            SELECT p.*, f.floor_no, a.building_address, t.name as tenant_name
            FROM PARKING_SLOTS p
            LEFT JOIN FLATS f ON p.flat_id = f.flat_id
            LEFT JOIN APARTMENTS a ON f.apartment_id = a.apartment_id
            LEFT JOIN TENANTS t ON f.flat_id = t.flat_id
        `);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Get tenant's parking slot
router.get('/tenant', authenticateToken, async (req, res) => {
    try {
        if (req.user.role !== 'tenant') {
            return res.status(403).json({ message: 'Access denied' });
        }

        const [rows] = await db.execute(`
            SELECT p.*, f.floor_no, a.building_address
            FROM PARKING_SLOTS p
            LEFT JOIN FLATS f ON p.flat_id = f.flat_id
            LEFT JOIN APARTMENTS a ON f.apartment_id = a.apartment_id
            LEFT JOIN TENANTS t ON f.flat_id = t.flat_id
            WHERE t.tenant_id = ?
        `, [req.user.id]);
        
        res.json(rows.length > 0 ? rows[0] : null);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Create new parking slot (Security only)
router.post('/', authenticateToken, authorize(['security']), async (req, res) => {
    try {
        const { status, flat_id } = req.body;
        
        const [result] = await db.execute(
            'INSERT INTO PARKING_SLOTS (status, flat_id) VALUES (?, ?)',
            [status, flat_id || null]
        );

        res.status(201).json({
            message: 'Parking slot created successfully',
            slot_id: result.insertId
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Update parking slot (Security only)
router.put('/:id', authenticateToken, authorize(['security']), async (req, res) => {
    try {
        const { id } = req.params;
        const { status, flat_id } = req.body;
        
        await db.execute(
            'UPDATE PARKING_SLOTS SET status = ?, flat_id = ? WHERE slot_id = ?',
            [status, flat_id || null, id]
        );

        res.json({ message: 'Parking slot updated successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

module.exports = router;