const express = require('express');
const app = express();
const mongoose = require('mongoose');
const userRoutes = require('./routes/user.routes');
const productRoutes = require('./routes/product.routes');
const orderRoutes = require('./routes/order.routes');
const path = require('path');
const cors = require('cors');
const session = require('express-session');
const cartRoute = require("./routes/cart");



//connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/admindata')
.then(() => console.log('Connected to MongoDB'))

//middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Middleware
app.use(cors({
    origin: 'http://localhost:5173', // frontend URL
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Session middleware
app.use(session({
    secret: 'secret123',
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 1000 * 60 * 60 } // 1 hour
}));


app.use("/api/users",  userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/cart", cartRoute);

app.listen(4000, () => {
    console.log('✅ Server is running on http://localhost:4000');
});