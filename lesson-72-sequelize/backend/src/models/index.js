import { Sequelize } from 'sequelize';
import dotenv from "dotenv";
import { Owner } from "./Owner.js";
import { Address } from "./Address.js";
import { Pet } from "./Pet.js";
import { Veterinarian } from "./Veterinarian.js";
import { VeterinarianPet } from "./VeterinarianPet.js";

dotenv.config();

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        dialect: 'postgres',
        // logging: false,
    }
);

Owner.initModel(sequelize);
Address.initModel(sequelize);
Pet.initModel(sequelize);
Veterinarian.initModel(sequelize);
VeterinarianPet.initModel(sequelize);

const models = {
    Owner,
    Address,
    Pet,
    Veterinarian,
    VeterinarianPet
};

Object.values(models).forEach((model) => {
    if (model.associate) {
        model.associate(models);
    }
});

export {
    sequelize,
    Owner,
    Address,
    Pet,
    Veterinarian,
    VeterinarianPet,
}