const db = require('../config/db');

// Save custom quote estimation to PostgreSQL
exports.saveCustomQuote = async (req, res) => {
    try {
        const { base_type, selected_addons, estimated_days, total_price, customer_name } = req.body;

        const queryText = `
            INSERT INTO custom_quotes (base_type, selected_addons, estimated_days, total_price, customer_name)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING *
        `;
        const values = [
            base_type,
            JSON.stringify(selected_addons || []),
            estimated_days,
            total_price,
            customer_name || 'Anonymous Estimator'
        ];

        const result = await db.query(queryText, values);
        res.status(201).json({
            success: true,
            message: 'Custom quote saved successfully',
            data: result.rows[0]
        });
    } catch (error) {
        console.error('Error saving quote:', error);
        res.status(500).json({ success: false, message: 'Server Error', error: error.message });
    }
};

// Get all custom quotes
exports.getAllQuotes = async (req, res) => {
    try {
        const result = await db.query('SELECT * FROM custom_quotes ORDER BY created_at DESC');
        res.status(200).json({
            success: true,
            count: result.rows.length,
            data: result.rows
        });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server Error', error: error.message });
    }
};
