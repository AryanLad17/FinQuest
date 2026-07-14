-- FinQuest Demo Seed Data
USE finquest_db;

-- Categories
INSERT IGNORE INTO categories (category_id, name, type) VALUES
(1, 'Allowance', 'INCOME'),
(2, 'Salary', 'INCOME'),
(3, 'Gift', 'INCOME'),
(4, 'Freelance', 'INCOME'),
(5, 'Investment', 'INCOME'),
(6, 'Other Income', 'INCOME'),
(7, 'Food', 'EXPENSE'),
(8, 'Transport', 'EXPENSE'),
(9, 'Education', 'EXPENSE'),
(10, 'Shopping', 'EXPENSE'),
(11, 'Entertainment', 'EXPENSE'),
(12, 'Bills', 'EXPENSE'),
(13, 'Other Expense', 'EXPENSE');

-- Demo Family
INSERT INTO families (family_id, name) VALUES (1, 'Sharma Family')
ON DUPLICATE KEY UPDATE name = 'Sharma Family';

-- Demo User (password: finquest)
INSERT INTO users (user_id, family_id, name, email, password_hash, role, family_role, financial_health_score)
VALUES (1, 1, 'Arjun Sharma', 'demo@finquest.com', 'finquest', 'ADULT', 'PARENT', 82)
ON DUPLICATE KEY UPDATE name = 'Arjun Sharma';

-- Demo Kid User
INSERT INTO users (user_id, family_id, name, email, password_hash, role, family_role, financial_health_score)
VALUES (2, 1, 'Riya Sharma', 'kid@finquest.com', 'finquest', 'KID', 'CHILD', 65)
ON DUPLICATE KEY UPDATE name = 'Riya Sharma';

-- Accounts for adult user
INSERT INTO accounts (account_id, user_id, account_type, balance) VALUES
(1, 1, 'SAVINGS', 12500.00),
(2, 1, 'WALLET', 340.00),
(3, 1, 'CHECKING', 5200.00)
ON DUPLICATE KEY UPDATE balance = VALUES(balance);

-- Accounts for kid user
INSERT INTO accounts (account_id, user_id, account_type, balance) VALUES
(4, 2, 'SAVINGS', 1500.00),
(5, 2, 'WALLET', 200.00)
ON DUPLICATE KEY UPDATE balance = VALUES(balance);

-- Sample Transactions (for user 1)
INSERT INTO transactions (account_id, category_id, amount, description) VALUES
(1, 2, 5000.00, 'Monthly salary'),
(2, 7, 120.00, 'School lunch'),
(2, 10, 200.00, 'Shopping - Stickers'),
(1, 1, 500.00, 'Weekly allowance'),
(3, 8, 150.00, 'Uber ride'),
(3, 11, 350.00, 'Movie tickets');

-- Budgets (for user 1, current month)
INSERT INTO budgets (user_id, category_id, limit_amount, month) VALUES
(1, 7, 3000.00, DATE_FORMAT(CURDATE(), '%Y-%m-01')),
(1, 8, 1000.00, DATE_FORMAT(CURDATE(), '%Y-%m-01')),
(1, 11, 1500.00, DATE_FORMAT(CURDATE(), '%Y-%m-01')),
(1, 10, 2000.00, DATE_FORMAT(CURDATE(), '%Y-%m-01'));

-- Savings Goals
INSERT INTO savings_goals (user_id, name, icon, target_amount, saved_amount) VALUES
(1, 'New Game', '🎮', 2000.00, 800.00),
(1, 'Birthday Trip', '✈️', 5000.00, 2100.00),
(2, 'New Bicycle', '🚲', 3000.00, 500.00);

-- Gamification
INSERT INTO user_gamification (user_id, coins, xp, level) VALUES
(1, 340, 450, 1),
(2, 120, 200, 1)
ON DUPLICATE KEY UPDATE coins = VALUES(coins);

-- Skills
INSERT IGNORE INTO skills (skill_id, name, description, max_level) VALUES
(1, 'Budgeting', 'Master the art of budgeting', 5),
(2, 'Saving', 'Build consistent saving habits', 5),
(3, 'Investing', 'Learn investment basics', 5);

-- User Skills
INSERT INTO user_skills (user_id, skill_id, level) VALUES
(1, 1, 2), (1, 2, 1), (1, 3, 1)
ON DUPLICATE KEY UPDATE level = VALUES(level);

-- Boss
INSERT INTO bosses (boss_id, name, target_amount, reward_xp, reward_coins, month)
VALUES (1, 'The Debt Dragon', 5000.00, 500, 200, DATE_FORMAT(CURDATE(), '%Y-%m-01'))
ON DUPLICATE KEY UPDATE name = 'The Debt Dragon';

-- Life Events
INSERT INTO life_events (user_id, type, title, description, impact_amount, status) VALUES
(1, 'EMERGENCY', 'Car Repair', 'Unexpected car maintenance needed', 2500.00, 'PENDING'),
(1, 'REWARD', 'Tax Refund', 'Annual tax refund received', 3000.00, 'PENDING'),
(1, 'LIFESTYLE', 'Gym Membership', 'Annual gym membership renewal', 1200.00, 'PENDING');
