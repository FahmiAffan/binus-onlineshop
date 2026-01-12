const mongoose = require('../connection').mongoose;

const Schema = mongoose.Schema;

const Product = new Schema({
    title: String,
    description: String,
    image: String,
    condition: { type: String, enum: ['second', 'new'] },
    quantity: Number,
    price: Number,
    seller: String
});

const ProductModel =
    mongoose.models.Product || mongoose.model("Product", Product);

module.exports = ProductModel;