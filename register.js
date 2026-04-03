const users = {};

module.exports = async (req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') return res.status(200).end();
    if (req.method !== 'POST') return res.status(405).json({ success: false });

    try {
        const { name, email, role, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ success: false, message: 'Missing fields' });
        }

        const hashedPassword = Buffer.from(password).toString('base64');

        users[email] = {
            name,
            email,
            role,
            password: hashedPassword,
        };

        const { password: _, ...user } = users[email];

        return res.status(200).json({
            success: true,
            user,
        });

    } catch (err) {
        return res.status(500).json({ success: false });
    }
};