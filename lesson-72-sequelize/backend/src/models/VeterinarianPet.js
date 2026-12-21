import { Model, DataTypes } from 'sequelize';

export class VeterinarianPet extends Model {
    static initModel(sequelize) {
        VeterinarianPet.init({
            vetId: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                field: 'vet_id',
                references: { model: 'veterinarians', key: 'id' },
                onDelete: 'CASCADE'
            },
            petId: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                field: 'pet_id',
                references: { model: 'pets', key: 'id' },
                onDelete: 'CASCADE'
            }
        }, {
            sequelize,
            modelName: 'VeterinarianPet',
            tableName: 'veterinarian_pet',
            timestamps: false
        });
    }
}