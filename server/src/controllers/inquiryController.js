const db = require('../config/db');

// Create new customer inquiry (Contact Form Submission)
exports.createInquiry = async (req, res) => {
    try {
        const { customer_name, contact_info, package_name, message } = req.body;

        if (!customer_name || !contact_info || !message) {
            return res.status(400).json({ success: false, message: 'Please provide name, contact info, and message' });
        }

        const queryText = `
            INSERT INTO inquiries (customer_name, contact_info, package_name, message)
            VALUES ($1, $2, $3, $4)
            RETURNING *
        `;
        const values = [customer_name, contact_info, package_name || 'General Inquiry', message];

        const result = await db.query(queryText, values);
        res.status(201).json({
            success: true,
            message: 'Inquiry submitted successfully to database',
            data: result.rows[0]
        });
    } catch (error) {
        console.error('Error saving inquiry:', error);
        res.status(500).json({ success: false, message: 'Server Error', error: error.message });
    }
};

// Get all customer inquiries
exports.getAllInquiries = async (req, res) => {
    try {
        const result = await db.query('SELECT * FROM inquiries ORDER BY created_at DESC');
        res.status(200).json({
            success: true,
            count: result.rows.length,
            data: result.rows
        });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server Error', error: error.message });
    }
};
