//server/app.js
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors');
require('dotenv').config();

const UserModel = require('./models/User')

const app = express();
app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MONGO_URL)
.then(() => console.log("MongoDB connected"))
.catch((err) => console.log(err))

app.post('/create', (req, res) => {
    console.log(req.body)
    UserModel.create(req.body)
    .then(users => res.json(users))
    .catch(err => res.json(err))
})

app.get('/read', (req, res) => {
    UserModel.find()
    .then(users => res.json(users))
    .catch(err => res.json(err))
})

app.get('/getUser/:id', (req, res) => {
  UserModel.findById(req.params.id)
    .then(user => res.json(user))
    .catch(err => res.json(err))
})

app.put('/update/:id', (req, res) => {
    UserModel.findByIdAndUpdate(req.params.id, { name: req.body.name, email: req.body.email }, { new: true })
    .then(user => res.json(user))
    .catch(err => res.json(err))
})

app.delete('/delete/:id', (req, res) => {
    UserModel.findByIdAndDelete(req.params.id)
    .then(user => res.json(user))
    .catch(err => res.json(err))
})

app.listen(process.env.PORT, () => {
    console.log("server running")
})