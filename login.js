const users = {};

module.exports = async (req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') return res.status(200).end();
    if (req.method !== 'POST') return res.status(405).json({ success: false, message: 'Method not allowed' });

    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ success: false, message: 'Email and password are required' });
        }

        if (!users[email]) {
            return res.status(401).json({ success: false, message: 'Account not found. Please register first.' });
        }

        const hashedPassword = Buffer.from(password).toString('base64');

        if (users[email].password !== hashedPassword) {
            return res.status(401).json({ success: false, message: 'Incorrect password' });
        }

        const { password: _, ...userWithoutPassword } = users[email];

        return res.status(200).json({
            success: true,
            message: 'Login successful!',
            user: userWithoutPassword,
        });
    } catch (error) {
        return res.status(500).json({ success: false, message: 'Server error' });
    }
};