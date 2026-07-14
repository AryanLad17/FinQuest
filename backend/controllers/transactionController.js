const db = require('../config/db');

exports.getTransactions = async (req, res) => {
    try {
        const { userId } = req.params;
        const [rows] = await db.query(`
            SELECT 
                t.transaction_id AS id,
                t.amount,
                t.description AS note,
                t.transaction_date AS date,
                t.account_id AS accountId,
                c.name AS category,
                c.type
            FROM transactions t
            JOIN accounts a ON t.account_id = a.account_id
            JOIN categories c ON t.category_id = c.category_id
            WHERE a.user_id = ?
            ORDER BY t.transaction_date DESC
        `, [userId]);

        const transactions = rows.map(r => ({
            ...r,
            amount: parseFloat(r.amount),
            type: r.type === 'INCOME' ? 'income' : 'expense',
        }));

        res.json({ success: true, transactions });
    } catch (error) {
        console.error('Get transactions error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
};

exports.addTransaction = async (req, res) => {
    try {
        const { accountId, categoryName, amount, note, type } = req.body;

        // Look up category by name and type
        const catType = type === 'income' ? 'INCOME' : 'EXPENSE';
        const [cats] = await db.query(
            'SELECT category_id FROM categories WHERE name = ? AND type = ?',
            [categoryName, catType]
        );

        let categoryId;
        if (cats.length === 0) {
            // Auto-create category if not found
            const [result] = await db.query(
                'INSERT INTO categories (name, type) VALUES (?, ?)',
                [categoryName, catType]
            );
            categoryId = result.insertId;
        } else {
            categoryId = cats[0].category_id;
        }

        // Insert transaction (the DB trigger auto-updates account balance)
        const [result] = await db.query(
            'INSERT INTO transactions (account_id, category_id, amount, description) VALUES (?, ?, ?, ?)',
            [accountId, categoryId, amount, note || '']
        );

        res.json({
            success: true,
            transaction: {
                id: result.insertId,
                accountId,
                category: categoryName,
                amount: parseFloat(amount),
                type,
                note,
                date: new Date().toISOString(),
            }
        });
    } catch (error) {
        console.error('Add transaction error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
};

exports.getSummary = async (req, res) => {
    try {
        const { userId } = req.params;
        const [rows] = await db.query(`
            SELECT 
                c.name AS category,
                c.type,
                SUM(t.amount) AS total
            FROM transactions t
            JOIN accounts a ON t.account_id = a.account_id
            JOIN categories c ON t.category_id = c.category_id
            WHERE a.user_id = ?
            GROUP BY c.category_id, c.name, c.type
        `, [userId]);

        const summary = rows.map(r => ({
            category: r.category,
            type: r.type.toLowerCase(),
            total: parseFloat(r.total),
        }));

        res.json({ success: true, summary });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
