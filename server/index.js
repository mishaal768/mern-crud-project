
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const UserModel = require('./models/User');

const app = express();

app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

// Get all users
app.get('/', (req, res) => {
    UserModel.find({})
        .then(users => res.json(users))
        .catch(err => res.json(err));
});

// Create user
app.post('/createUser', (req, res) => {
    UserModel.create(req.body)
        .then(user => res.json(user))
        .catch(err => res.json(err));
});

// Get single user
app.get('/getUser/:id', (req, res) => {
    UserModel.findById(req.params.id)
        .then(user => res.json(user))
        .catch(err => res.json(err));
});

// Update user
app.put('/updateUser/:id', (req, res) => {
    UserModel.findByIdAndUpdate(req.params.id, req.body, { new: true })
        .then(user => res.json(user))
        .catch(err => res.json(err));
});

// Delete user
app.delete('/deleteUser/:id', (req, res) => {
    UserModel.findByIdAndDelete(req.params.id)
        .then(user => res.json(user))
        .catch(err => res.json(err));
});

// Start server
app.listen(3001, () => {
    console.log("Server is running on port 3001");
});
