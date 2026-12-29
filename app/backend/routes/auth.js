const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { OAuth2Client } = require('google-auth-library');
const User = require('../models/user');

const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET;
let cachedGoogleClientId = null;
let googleClient = null;

function getGoogleClient() {
    const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
    if (!clientId) return null;
    if (!googleClient || cachedGoogleClientId !== clientId) {
        googleClient = new OAuth2Client(clientId);
        cachedGoogleClientId = clientId;
    }
    return { client: googleClient, clientId };
}

// Sign Up Route
router.post('/signup', async (req, res) => {
    const name = (req.body?.name || '').trim();
    const email = (req.body?.email || '').trim().toLowerCase();
    const password = req.body?.password;

    if (!name || !email || !password) {
        return res.status(400).json({ msg: 'Name, email, and password are required' });
    }
    if (!JWT_SECRET) {
        return res.status(500).json({ msg: 'Server authentication secret is not configured.' });
    }

    try {
        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ msg: 'User already exists' });
        }

        user = new User({ name, email, password });

        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);
        await user.save();

        const payload = {
            user: { id: user.id, role: user.role }, // Include role in payload
        };

        const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' });
        return res.json({ token, username: user.name });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// Login Route
router.post('/login', async (req, res) => {
    const email = (req.body?.email || '').trim().toLowerCase();
    const password = req.body?.password;

    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required' });
    }
    if (!JWT_SECRET) {
        return res.status(500).json({ message: 'Server authentication secret is not configured.' });
    }

    try {
        let user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'User not found' });
        }

        if (!user.password) {
            return res.status(400).json({ message: 'This account uses Google Sign-In. Please continue with Google.' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Incorrect password' });
        }

        const payload = {
            user: { id: user.id, role: user.role }, // Include role in payload
        };

        const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' });
        return res.json({ token, username: user.name });
    } catch (err) {
        console.error('Login error:', err.message);
        res.status(500).send('Server error');
    }
});

// Guest Email Verification Route
router.post('/guest_login', async (req, res) => {
    const email = (req.body?.email || '').trim().toLowerCase();

    try {
        if (!email) {
            return res.status(400).json({ message: 'Email is required' });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Email not found' });
        }

        return res.status(200).json({ message: 'Email verified successfully' });
    } catch (err) {
        console.error('Guest email verification error:', err);
        res.status(500).json({ message: 'Internal server error' });
    }
});




// Google OAuth Sign-In / Sign-Up Route (ID token verification)
router.post('/google', async (req, res) => {
    const { credential } = req.body || {};

    const googleAuth = getGoogleClient();
    if (!googleAuth) {
        return res.status(500).json({ message: 'Google OAuth is not configured on the server. Set GOOGLE_CLIENT_ID in backend/.env.' });
    }

    if (!JWT_SECRET) {
        return res.status(500).json({ message: 'Server authentication secret is not configured.' });
    }

    if (!credential || typeof credential !== 'string') {
        return res.status(400).json({ message: 'Google credential token is required.' });
    }

    try {
        const ticket = await googleAuth.client.verifyIdToken({
            idToken: credential,
            audience: googleAuth.clientId,
        });
        const googlePayload = ticket.getPayload();

        if (!googlePayload || !googlePayload.sub || !googlePayload.email || !googlePayload.email_verified) {
            return res.status(401).json({ message: 'Google account email could not be verified.' });
        }

        const email = googlePayload.email.trim().toLowerCase();
        const googleId = googlePayload.sub;
        const name = (googlePayload.name || email.split('@')[0]).trim();
        const avatar = googlePayload.picture || '';

        let user = await User.findOne({ $or: [{ googleId }, { email }] });

        if (user) {
            let changed = false;
            if (!user.googleId) {
                user.googleId = googleId;
                changed = true;
            }
            if (!user.avatar && avatar) {
                user.avatar = avatar;
                changed = true;
            }
            if (changed) {
                await user.save();
            }
        } else {
            user = new User({
                name,
                email,
                googleId,
                authProvider: 'google',
                avatar,
            });
            await user.save();
        }

        const jwtPayload = {
            user: { id: user.id, role: user.role },
        };

        const token = jwt.sign(jwtPayload, JWT_SECRET, { expiresIn: '1h' });
        return res.json({
            token,
            username: user.name,
            email: user.email,
            avatar: user.avatar || '',
        });
    } catch (err) {
        console.error('Google auth error:', err.message);
        if (err.code === 11000) {
            return res.status(409).json({ message: 'An account conflict occurred. Please try signing in again.' });
        }
        return res.status(401).json({ message: 'Invalid or expired Google token.' });
    }
});

module.exports = router;
