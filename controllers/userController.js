const supabase = require('../config/supabase');

const getBalance = async (req, res) => {
    try {
        const username = req.user.username;

        const { data: user, error } = await supabase
            .from('koduser')
            .select('balance')
            .eq('username', username)
            .single();

        if (error || !user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json({ message: `Your balance is: ₹${user.balance.toLocaleString('en-IN')}` });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Internal server error' });
    }
};

const getProfile = async (req, res) => {
    try {
        const username = req.user.username;
        res.status(200).json({ username });
    } catch (err) {
        res.status(500).json({ message: 'Internal server error' });
    }
};

module.exports = { getBalance, getProfile };
