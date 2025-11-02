const express = require('express');
const router = express.Router();
const User = require('../models/user.model');

// Middleware to check session
const checkLogin = (req, res, next) => {
    if (req.session.user) {
        next();
    } else {
        res.status(401).json({ message: "Unauthorized! Please login first." });
    }
};


// Register a new user
router.post('/register', async (req, res) => {
    try{
        const { fullname, email, username, password } = req.body;
        

        if (!fullname || !email || !username || !password) {
      return res.status(400).json({ message: "All fields required" });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(409).json({ message: "User already exists" });
    }

    const existingUsername = await User.findOne({ username });
    if (existingUsername) {
      return res.status(409).json({ message: "Username already taken" });
    }

    const newUser = new User({ fullname, email, username, password });
    await newUser.save();
    res.status(201).json({ message: "User registered successfully" });

     res.json({ message: "Logged in successfully" });

       // res.json({
     // success: true,
     // message: "Register route working!",
     // data: { fullname, email, username, password }
   // });

    } catch (error) {
            console.error("❌ Error:", error);
    res.status(500).json({ success: false, message: "Server error" });
    }
});

router.get('/register', async (req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (error) {
        console.error("❌ Error fetching users:", error);
    res.status(500).json({ success: false, message: "Server error" });
    }
});

// login

router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    if (user.password !== password)
      return res.status(401).json({ message: "Incorrect password" });

    // store user session
        req.session.user = {
            id: user._id,
            fullname: user.fullname,
            email: user.email,
            username: user.username
        };

    res.json({ message: "Logged in successfully", user: req.session.user });

     

    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});


// Logout user
router.post('/logout', (req, res) => {
    req.session.destroy(err => {
        if (err) return res.status(500).json({ message: "Logout failed" });
        res.clearCookie('connect.sid'); // remove cookie
        res.json({ message: "Logged out successfully" });
    });
});

router.get('/dashboard', checkLogin, (req, res) => {
    res.json({ message: "Welcome to dashboard", user: req.session.user });
});


module.exports = router;
