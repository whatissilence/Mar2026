
import dotenv from 'dotenv';
import express from 'express';
import { Op } from 'sequelize';
import { sequelize, Owner, Veterinarian, Pet } from './models/index.js';


dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('Server is running!');
});

app.get('/owners', async(req, res) => {
    // const owners = await Owner.findAll();
    const owners = await Owner.findAndCountAll();

    res.json(owners);
});

app.get('/owners/:id', async(req, res) => {
    const owner = await Owner.findByPk(req.params.id);

    if (!owner) {
        return res.status(404).json({ error: 'Owner not found' });
    }

    res.json(owner);
});

app.get('/vets', async(req, res) => {
    const vets = await Veterinarian.findAll();
    res.json(vets);
});

app.get('/pets', async(req, res) => {
    const { type, vaccinated } = req.query;

    const pets = await Pet.findAll({
        attributes: ['name', 'type', 'vaccinated'],
        where: {
            type,
            vaccinated
        },
        include: [
            { model: Owner, as: 'owner', attributes: ['name', 'phone'] },
            { model: Veterinarian, as: 'veterinarians', attributes: ['name', 'phone'] }
        ],
    });
    res.json(pets);
});

app.get('/demo', async(req, res) => {
    // const someOwner = await Owner.create({
    //     name: 'John Doe',
    //     phone: '123-456-7890',
    //     address: {
    //         street: '123 Main St',
    //         home: 32,
    //         flat: 5
    //     }
    // }, {
    //     include: ['address'],
    // });

    // const owner = await Owner.update({
    //     name: 'Corban Dallas',
    // }, {
    //     where: {
    //         id: 8
    //     },
    //     returning: true
    // })

    // const owner = await Owner.findByPk(8);
    // owner.name = 'Corban Dallas';
    //

    //
    // await owner.save();

    // const owner = await Owner.findByPk(8, {
    //     raw: true
    // });

    // const result = await Owner.destroy({
    //     where: {
    //         id: 8
    //     }
    // });

    // const vets = await Veterinarian.findAll({
    //     where: {
    //         name: 'Dr. Alice Green',
    //         phone: '555-6789'
    //     },
    // });

    // const vets = await Veterinarian.findAll({
    //     where: {
    //         [Op.or]: [
    //             { name: 'Dr. Alice Green' },
    //             { phone: '555-7890' }
    //         ]
    //     },
    // });

    // const elderDogs = await Pet.findAll({
    //     where: {
    //         type: 'dog',
    //         birthday: {
    //             [Op.lt]: '2019-11-30'
    //         }
    //     },
    // });

    // const vets = await Veterinarian.findAll({
    //     where: {
    //         name: {
    //             [Op.iLike]: '%Alice%'
    //         }
    //     }
    // })

    // const pets = await Pet.findAll({
    //     limit: 2,
    //     offset: 2,
    //     order: [['name', 'ASC'], ['id', 'DESC'] ]
    // });

    const spike = await Pet.findByPk(7);
    const alice = await Veterinarian.findByPk(1);

    await spike.addVeterinarian(alice);

    res.json(spike);
});



async function connect() {
    try {
        await sequelize.authenticate();
        console.log("Database connected!");

        app.listen(PORT, () => {
            console.log(`Server started and listening to http://localhost:${PORT}`);
        })

    } catch (e) {
        console.error('Error connection with Database', e);
    }
}

connect();