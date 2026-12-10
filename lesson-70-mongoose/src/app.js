import dotenv from 'dotenv';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import Person from "./models/Person.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const connectionString = process.env.MONGO_CONNECTION_STRING;

if (!connectionString) {
    console.error('MONGO_CONNECTION_STRING is not defined in the environment variables');
    process.exit(1);
}

app.use(cors());

app.get('/', async (req, res) => {
    const persons = await Person.where('age').gt(18).lt(30).sort('-age').limit(10);

    res.json(persons);
})

app.get('/update', async (req, res) => {
    const person = await Person.findById('6b1ae8f7694bbce2d5b34fbc')
        .populate('mother');

    person.age = 19;

    await person.save();

    res.json(person);
})

app.get('/create', async (req, res) => {
    try {
        const person = new Person({
            name: 'Jack Daniels7',
            mother: '6b1ae61983286ce86080f60f',
            email: 'jack7@example.com'
        });

        await person.save();
        res.json(person);
    } catch (e) {
        console.error('Error creating person', e);
        res.status(400).send('Error creating person: ' + e.message);
    }

});



async function connect() {
    try {
        await mongoose.connect(connectionString);
        console.log('Connected to MongoDB');

        app.listen(PORT, () => {
            console.log(`Server started and listening to http://localhost:${PORT}`);
        })

    } catch (e) {
        console.error('Error connection with Database', e);
    }
}

connect();