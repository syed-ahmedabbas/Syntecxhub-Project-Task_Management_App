const UserModel = require('../Models/UserModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'jwt_secret_key_12345';

const signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ message: 'Name, email, and password are required', success: false });
        }

        const existingUser = await UserModel.findOne({ email: email.toLowerCase() });
        if (existingUser) {
            return res.status(409).json({ message: 'User with this email already exists', success: false });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new UserModel({
            name,
            email: email.toLowerCase(),
            password: hashedPassword
        });

        await newUser.save();

        const token = jwt.sign(
            { _id: newUser._id, id: newUser._id, email: newUser.email, name: newUser.name },
            JWT_SECRET,
            { expiresIn: '24h' }
        );

        const userObj = { _id: newUser._id, id: newUser._id, name: newUser.name, email: newUser.email };

        res.status(201).json({
            message: 'User registered successfully',
            success: true,
            token,
            jwtToken: token,
            user: userObj,
            name: newUser.name,
            email: newUser.email,
            _id: newUser._id
        });
    } catch (err) {
        console.error('Signup/Register error:', err);
        res.status(500).json({ message: 'Internal server error during signup', success: false });
    }
};

const register = signup;

const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required', success: false });
        }

        const user = await UserModel.findOne({ email: email.toLowerCase() });
        if (!user) {
            return res.status(403).json({ message: 'Invalid credentials', success: false });
        }

        const isPassEqual = await bcrypt.compare(password, user.password);
        if (!isPassEqual) {
            return res.status(403).json({ message: 'Invalid credentials', success: false });
        }

        const token = jwt.sign(
            { _id: user._id, id: user._id, email: user.email, name: user.name },
            JWT_SECRET,
            { expiresIn: '24h' }
        );

        const userObj = { _id: user._id, id: user._id, name: user.name, email: user.email };

        res.status(200).json({
            message: 'Login successfully',
            success: true,
            token,
            jwtToken: token,
            user: userObj,
            name: user.name,
            email: user.email,
            _id: user._id
        });
    } catch (err) {
        console.error('Login error:', err);
        res.status(500).json({ message: 'Internal server error during login', success: false });
    }
};

module.exports = {
    signup,
    register,
    login
};
