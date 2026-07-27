const db = require('../config/db');

// Get all packages
exports.getAllPackages = async (req, res) => {
    try {
        const result = await db.query('SELECT * FROM packages ORDER BY price ASC');
        res.status(200).json({
            success: true,
            count: result.rows.length,
            data: result.rows
        });
    } catch (error) {
        console.error('Error fetching packages:', error);
        res.status(500).json({ success: false, message: 'Server Error', error: error.message });
    }
};

// Get package by code
exports.getPackageByCode = async (req, res) => {
    try {
        const { code } = req.params;
        const result = await db.query('SELECT * FROM packages WHERE code = $1', [code]);
        if (result.rows.length === 0) {
            return res.status(404).json({ success: false, message: 'Package not found' });
        }
        res.status(200).json({ success: true, data: result.rows[0] });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server Error', error: error.message });
    }
};
