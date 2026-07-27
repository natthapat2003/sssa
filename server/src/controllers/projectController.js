const db = require('../config/db');

// Get all projects
exports.getAllProjects = async (req, res) => {
    try {
        const result = await db.query('SELECT * FROM projects ORDER BY created_at DESC');
        res.status(200).json({
            success: true,
            count: result.rows.length,
            data: result.rows
        });
    } catch (error) {
        console.error('Error fetching projects:', error);
        res.status(500).json({ success: false, message: 'Server Error', error: error.message });
    }
};

// Create new project
exports.createProject = async (req, res) => {
    try {
        const { title, category, description, image_url, features, tech_stack, live_url, github_url } = req.body;
        
        const queryText = `
            INSERT INTO projects (title, category, description, image_url, features, tech_stack, live_url, github_url)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
            RETURNING *
        `;
        const values = [
            title,
            category,
            description,
            image_url,
            JSON.stringify(features || []),
            JSON.stringify(tech_stack || []),
            live_url,
            github_url
        ];

        const result = await db.query(queryText, values);
        res.status(201).json({ success: true, data: result.rows[0] });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server Error', error: error.message });
    }
};
