const express = require('express')
const app = express()
const { mongoose } = require('./connection');
const product = require('./model/product');
const cors = require('cors')

require('dotenv').config()

app.use(express.json());
app.use(cors({
    origin: ['*','http://localhost:5173'],
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
}));

app.get('/api/product', async (req, res) => {
    product.find().then((data) => {
        res.json({ data }).status(200);
    }).catch((err) => {
        res.status(500).send('Error retrieving products').json();
    });
})

app.get('/api/product/:id', async (req, res) => {
    const findedProduct = await product.findById(req.params.id);
    if (!findedProduct) {
        return res.status(404).send('Product not found');
    }

    res.send(findedProduct).status(200);
})

app.post('/api/product', async (req, res) => {
    const newProduct = new product({
        title: req.body.title,
        description: req.body.description,
        image: req.body.image,
        condition: req.body.condition,
        quantity: req.body.quantity,
        price: req.body.price,
        seller: req.body.seller
    });

    const data = await newProduct.save();

    res.send({ data }).status(201);
})

app.put('/api/product/:id', async (req, res) => {
    const findedProduct = await product.findById(req.params.id);
    if (!findedProduct) {
        return res.status(404).send('Product not found');
    }

    const newProduct = findedProduct.set({
        title: req.body.title,
        description: req.body.description,
        image: req.body.image,
        condition: req.body.condition,
        quantity: req.body.quantity,
        price: req.body.price,
        seller: req.body.seller
    });

    const data = await newProduct.save();

    res.send({ data }).status(200);
})

app.delete('/api/product/:id', async (req, res) => {
    const data = await product.findByIdAndDelete(req.params.id);
    if (!data) {
        return res.status(404).send('Product not found');
    }

    res.send({ data }).status(200);
})

mongoose.connection.on('error', err => {
    console.error('MongoDB connection error:', err);
});

app.listen(process.env.BASE_URL || 3000, () => {
    console.log(`Server is running on http://localhost:${process.env.BASE_URL || 3000}}`)
})

