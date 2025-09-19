const express = require('express');
const bcrypt = require('bcryptjs');
const db = require('../config/database');
const { authenticateToken, authorize } = require('../middleware/auth');
const router = express.Router();

// Get all tenants
router.get('/', authenticateToken, authorize(['admin', 'manager','security']), async (req, res) => {
    try {
        const [rows] = await db.execute(`
            SELECT t.*, f.floor_no, a.building_address 
            FROM TENANTS t
            LEFT JOIN FLATS f ON t.flat_id = f.flat_id
            LEFT JOIN APARTMENTS a ON f.apartment_id = a.apartment_id
        `);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Get tenant profile (own data)
router.get('/profile', authenticateToken, async (req, res) => {
    try {
        const [rows] = await db.execute(`
            SELECT t.*, f.floor_no, a.building_address 
            FROM TENANTS t
            LEFT JOIN FLATS f ON t.flat_id = f.flat_id
            LEFT JOIN APARTMENTS a ON f.apartment_id = a.apartment_id
            WHERE t.tenant_id = ?
        `, [req.user.id]);
        
        if (rows.length === 0) {
            return res.status(404).json({ message: 'Tenant not found' });
        }
        
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Create new tenant
router.post('/', authenticateToken, authorize(['manager','security']), async (req, res) => {
    try {
        const { name, phone_no, email, password, flat_id } = req.body;
        
        const hashedPassword = await bcrypt.hash(password, 10);
        
        const [result] = await db.execute(
            'INSERT INTO TENANTS (name, phone_no, email, password, flat_id) VALUES (?, ?, ?, ?, ?)',
            [name, phone_no, email, hashedPassword, flat_id]
        );

        res.status(201).json({
            message: 'Tenant created successfully',
            tenant_id: result.insertId
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Update tenant
router.put('/:id', authenticateToken, authorize(['admin', 'manager', 'tenant']), async (req, res) => {
    try {
        const { id } = req.params;
        const { name, phone_no, email } = req.body;
        
        // Check if user can update this tenant
        if (req.user.role === 'tenant' && req.user.id != id) {
            return res.status(403).json({ message: 'Unauthorized' });
        }
        
        await db.execute(
            'UPDATE TENANTS SET name = ?, phone_no = ?, email = ? WHERE tenant_id = ?',
            [name, phone_no, email, id]
        );

        res.json({ message: 'Tenant updated successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Delete tenant (Manager only)
router.delete('/:id', authenticateToken, authorize(['manager']), async (req, res) => {
    try {
        const { id } = req.params;
        
        await db.execute('DELETE FROM TENANTS WHERE tenant_id = ?', [id]);
        res.json({ message: 'Tenant deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

module.exports = router;