const db = require('../config/db');

exports.register = async (req, res) => {
    try {
        const { name, age, email, password } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ success: false, message: 'Name, email, and password are required' });
        }

        // Check if email already exists
        const [existing] = await db.query('SELECT user_id FROM users WHERE email = ?', [email]);
        if (existing.length > 0) {
            return res.status(409).json({ success: false, message: 'Email already registered' });
        }

        const role = (age && parseInt(age) < 18) ? 'KID' : 'ADULT';
        const familyRole = role === 'KID' ? 'CHILD' : 'PARENT';

        // Create user (storing plain password for demo — use bcrypt in production)
        const [result] = await db.query(
            'INSERT INTO users (name, email, password_hash, role, family_role) VALUES (?, ?, ?, ?, ?)',
            [name, email, password, role, familyRole]
        );
        const userId = result.insertId;

        // Create default accounts
        await db.query(
            'INSERT INTO accounts (user_id, account_type, balance) VALUES (?, ?, ?), (?, ?, ?)',
            [userId, 'SAVINGS', 0, userId, 'WALLET', 0]
        );

        // Init gamification
        await db.query(
            'INSERT INTO user_gamification (user_id, coins, xp, level) VALUES (?, 0, 0, 1)',
            [userId]
        );

        // Fetch created user
        const [users] = await db.query('SELECT * FROM users WHERE user_id = ?', [userId]);
        const user = users[0];

        res.json({
            success: true,
            user: {
                id: user.user_id,
                name: user.name,
                email: user.email,
                age: age ? parseInt(age) : 25,
                role: user.role,
                financial_health_score: user.financial_health_score,
            }
        });
    } catch (error) {
        console.error('Register error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ success: false, message: 'Email and password required' });
        }

        const [users] = await db.query('SELECT * FROM users WHERE email = ? AND password_hash = ?', [email, password]);
        if (users.length === 0) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }

        const user = users[0];
        res.json({
            success: true,
            user: {
                id: user.user_id,
                name: user.name,
                email: user.email,
                role: user.role,
                financial_health_score: user.financial_health_score,
            }
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
};

exports.getMe = async (req, res) => {
    try {
        const { userId } = req.params;
        const [users] = await db.query('SELECT * FROM users WHERE user_id = ?', [userId]);
        if (users.length === 0) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }
        const user = users[0];
        res.json({
            success: true,
            user: {
                id: user.user_id,
                name: user.name,
                email: user.email,
                role: user.role,
                financial_health_score: user.financial_health_score,
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
