const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const supabase = require('../config/supabase');

const register = async (req, res) => {
    try {
        const { username, email, password, phone } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({ message: 'Username, email, and password are required' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const { data, error } = await supabase
            .from('koduser')
            .insert([
                { username, email, password: hashedPassword, phone }
            ])
            .select()
            .single();

        if (error) {
            console.error('Registration error:', error);
            if (error.code === '23505') {
                return res.status(409).json({ message: 'Username or email already exists' });
            }
            return res.status(500).json({ message: 'Error creating user. Check database schema.' });
        }

        res.status(201).json({ message: 'Registration successful', redirect: '/index.html' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Internal server error' });
    }
};

const login = async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ message: 'Username and password are required' });
        }

        const { data: user, error } = await supabase
            .from('koduser')
            .select('*')
            .eq('username', username)
            .single();

        if (error || !user) {
            return res.status(401).json({ message: 'Invalid username or password' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid username or password' });
        }

        const token = jwt.sign(
            { username: user.username, role: user.role, uid: user.uid },
            process.env.JWT_SECRET || 'jwt_secret_fallback',
            { expiresIn: '1h' }
        );

        // Store token in UserToken table
        const expiryDate = new Date();
        expiryDate.setHours(expiryDate.getHours() + 1);

        const { error: tokenError } = await supabase
            .from('usertoken')
            .insert([
                { token, uid: user.uid, expiry: expiryDate.toISOString() }
            ]);

        if (tokenError) {
            console.error('Token store error:', tokenError);
            // Optionally proceed even if token store fails, but better to log it.
        }

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 3600000 // 1 hour
        });

        res.status(200).json({ message: 'Login successful', redirect: '/dashboard.html' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Internal server error' });
    }
};

const logout = (req, res) => {
    res.clearCookie('token');
    res.status(200).json({ message: 'Logged out successfully', redirect: '/index.html' });
};

module.exports = { register, login, logout };
