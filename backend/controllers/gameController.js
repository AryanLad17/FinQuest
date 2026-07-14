const db = require('../config/db');

exports.getPendingEvents = async (req, res) => {
    try {
        const userId = req.user?.id || 1; // Assuming auth middleware sets req.user
        const [rows] = await db.query(
            "SELECT * FROM life_events WHERE user_id = ? AND status = 'PENDING'",
            [userId]
        );
        res.json({ success: true, events: rows });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

exports.resolveEvent = async (req, res) => {
    try {
        const { eventId } = req.params;
        const { choice } = req.body; // 'ACCEPT' or 'REJECT'
        
        // 1. Fetch event details
        const [eventRows] = await db.query("SELECT * FROM life_events WHERE event_id = ?", [eventId]);
        if (eventRows.length === 0) return res.status(404).json({ success: false, message: 'Event not found' });
        
        const event = eventRows[0];
        if (event.status !== 'PENDING') {
            return res.status(400).json({ success: false, message: 'Event already resolved' });
        }

        // 2. Logic to handle choice
        // Emergencies cannot be rejected perfectly without penalty, but simplified logic here:
        if (choice === 'ACCEPT' || event.type === 'EMERGENCY') {
            // Apply financial impact
            // Note: In a real system, you'd specify account_id. Defaulting to an arbitrary ID for demo.
            await db.query(
                "INSERT INTO transactions (account_id, category_id, amount, description) VALUES (?, ?, ?, ?)",
                [1, 1, event.impact_amount, event.title] // Assuming account 1, category 1
            );
        }

        // 3. Mark as resolved
        await db.query("UPDATE life_events SET status = 'RESOLVED' WHERE event_id = ?", [eventId]);
        
        res.json({ success: true, message: `Event ${choice} successfully resolved.` });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
