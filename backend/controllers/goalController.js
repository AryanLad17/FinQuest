const db = require('../config/db');

exports.getGoals = async (req, res) => {
    try {
        const { userId } = req.params;
        const [rows] = await db.query(
            'SELECT goal_id AS id, name, icon, target_amount AS target, saved_amount AS saved FROM savings_goals WHERE user_id = ?',
            [userId]
        );

        const goals = rows.map(r => ({
            ...r,
            target: parseFloat(r.target),
            saved: parseFloat(r.saved),
        }));

        res.json({ success: true, goals });
    } catch (error) {
        console.error('Get goals error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
};

exports.addGoal = async (req, res) => {
    try {
        const { userId, name, icon, target } = req.body;
        const [result] = await db.query(
            'INSERT INTO savings_goals (user_id, name, icon, target_amount) VALUES (?, ?, ?, ?)',
            [userId, name, icon || '🌟', target]
        );

        res.json({
            success: true,
            goal: { id: result.insertId, name, icon: icon || '🌟', target: parseFloat(target), saved: 0 }
        });
    } catch (error) {
        console.error('Add goal error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
};

exports.contribute = async (req, res) => {
    try {
        const { goalId } = req.params;
        const { amount } = req.body;

        await db.query(
            'UPDATE savings_goals SET saved_amount = LEAST(saved_amount + ?, target_amount) WHERE goal_id = ?',
            [amount, goalId]
        );

        const [rows] = await db.query('SELECT * FROM savings_goals WHERE goal_id = ?', [goalId]);
        if (rows.length === 0) return res.status(404).json({ success: false, message: 'Goal not found' });

        res.json({
            success: true,
            goal: {
                id: rows[0].goal_id,
                name: rows[0].name,
                icon: rows[0].icon,
                target: parseFloat(rows[0].target_amount),
                saved: parseFloat(rows[0].saved_amount),
            }
        });
    } catch (error) {
        console.error('Contribute error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
};
