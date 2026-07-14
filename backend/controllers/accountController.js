const db = require('../config/db');

exports.getAccounts = async (req, res) => {
    try {
        const { userId } = req.params;
        const [rows] = await db.query(
            'SELECT account_id AS id, account_type AS type, balance FROM accounts WHERE user_id = ?',
            [userId]
        );

        // Map type to display name
        const typeNames = { SAVINGS: 'Main Savings', CHECKING: 'Checking', WALLET: 'Allowance' };
        const accounts = rows.map(r => ({
            ...r,
            name: typeNames[r.type] || r.type,
            balance: parseFloat(r.balance),
        }));

        res.json({ success: true, accounts });
    } catch (error) {
        console.error('Get accounts error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
};
