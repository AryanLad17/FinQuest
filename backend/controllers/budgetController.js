const db = require('../config/db');

exports.getBudgets = async (req, res) => {
    try {
        const { userId } = req.params;
        const [rows] = await db.query(`
            SELECT 
                b.budget_id AS id,
                c.name AS category,
                b.limit_amount AS \`limit\`,
                b.month,
                COALESCE(spent.total, 0) AS spent
            FROM budgets b
            JOIN categories c ON b.category_id = c.category_id
            LEFT JOIN (
                SELECT c2.name AS cat_name, SUM(t.amount) AS total
                FROM transactions t
                JOIN categories c2 ON t.category_id = c2.category_id
                JOIN accounts a ON t.account_id = a.account_id
                WHERE a.user_id = ? AND c2.type = 'EXPENSE'
                  AND MONTH(t.transaction_date) = MONTH(CURDATE())
                  AND YEAR(t.transaction_date) = YEAR(CURDATE())
                GROUP BY c2.name
            ) spent ON spent.cat_name = c.name
            WHERE b.user_id = ?
              AND b.month = DATE_FORMAT(CURDATE(), '%Y-%m-01')
        `, [userId, userId]);

        // Map icons
        const iconMap = { Food: '🍔', Transport: '🚌', Education: '📚', Shopping: '🛍️', Entertainment: '🎬', Bills: '📄' };
        const budgets = rows.map(r => ({
            ...r,
            limit: parseFloat(r.limit),
            spent: parseFloat(r.spent),
            icon: iconMap[r.category] || '💳',
        }));

        res.json({ success: true, budgets });
    } catch (error) {
        console.error('Get budgets error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
};

exports.addBudget = async (req, res) => {
    try {
        const { userId, category, limit } = req.body;

        // Find category_id
        const [cats] = await db.query(
            'SELECT category_id FROM categories WHERE name = ? AND type = "EXPENSE"',
            [category]
        );
        if (cats.length === 0) {
            return res.status(404).json({ success: false, message: 'Category not found' });
        }
        const categoryId = cats[0].category_id;
        const month = new Date().toISOString().slice(0, 7) + '-01'; // YYYY-MM-01

        // Upsert budget
        await db.query(`
            INSERT INTO budgets (user_id, category_id, limit_amount, month) VALUES (?, ?, ?, ?)
            ON DUPLICATE KEY UPDATE limit_amount = ?
        `, [userId, categoryId, limit, month, limit]);

        res.json({ success: true, message: 'Budget saved' });
    } catch (error) {
        console.error('Add budget error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
};
