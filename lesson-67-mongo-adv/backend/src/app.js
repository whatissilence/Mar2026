import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import { dbConnect, db } from "./db.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());

app.get('/', (req, res) => {
    res.send('Server is alive');
})

app.get('/movies', async (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const perPage = parseInt(req.query.perPage) || 10;

    const moviesCollection = db.collection('movies');
    const totalCount = await moviesCollection.countDocuments();

    const skip = (page - 1) * perPage;
    const limit = perPage;

    const result = await moviesCollection.find({}).sort({ title: 1 }).skip(skip).limit(limit).toArray();

    res.json({
        totalCount,
        data: result,
    });
});


app.get('/create-orders', async (req, res) => {
    await db.createCollection('orders');
    const ordersCollection = db.collection('orders');

    const orders = [
        {product: "toothbrush", total: 4.75, customer: "Mike"},
        {product: "guitar", total: 199.99, customer: "Tom"},
        {product: "milk", total: 11.33, customer: "Mike"},
        {product: "pizza", total: 8.50, customer: "Karen"},
        {product: "toothbrush", total: 4.75, customer: "Karen"},
        {product: "pizza", total: 4.75, customer: "Dave"},
        {product: "toothbrush", total: 4.75, customer: "Mike"},
    ];

    const result = await ordersCollection.insertMany(orders);
    res.json(result);
})


app.get('/orders', async (req, res) => {
    const ordersCollection = db.collection('orders');
    // const result = await ordersCollection.count({ product: 'toothbrush'});
    // const result = await ordersCollection.distinct('customer');

    const result = await ordersCollection.aggregate([
        {
            $match: { product: { $in: ['toothbrush', 'pizza'] } }
        },
        {
            $group: {
                _id: '$product',
                totalSales: { $sum: '$total' },
                kilkist: { $sum: 1 },
                averagePrice: { $avg: '$total' }
            }
        },
        {
            $sort: { kilkist: -1, _id: -1 }
        }
    ]).toArray();

    res.json(result);
});

app.get('/indexes', async (req, res) => {
    // const ordersCollection = db.collection('orders');
    // const result = await ordersCollection.createIndex({ product: 1});

    const personsCollection = db.collection('persons');
    // const result = await personsCollection.createIndex({ email: 1 }, { unique: true });
    // const result = await personsCollection.createIndex({ 'tomatoes.viewers.rating': 1 });

    res.json({});
})

app.get('/explain', async (req, res) => {
    const moviesCollection = db.collection('movies');
    const titleSimpleSearch = await moviesCollection.find({title: 'Dinosaurs'}).explain();
    const titleTextSearch = await moviesCollection.find({$text: { $search: 'Dinosaurs' }}).explain();
    const regexSearch = await moviesCollection.find({title: {$regex: /^dinosaurs$/i}}).explain();

    res.json(regexSearch);
})


async function connect() {
    try {
        await dbConnect();

        app.listen(PORT, () => {
            console.log(`Server started and listening to http://localhost:${PORT}`);
        })

    } catch (e) {
        console.error('Error connection with Database', e);
    }
}

connect();