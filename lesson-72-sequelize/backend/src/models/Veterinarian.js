import { Model, DataTypes } from 'sequelize';

export class Veterinarian extends Model {
    static initModel(sequelize) {
        Veterinarian.init({
            id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true
            },
            name: {
                type: DataTypes.STRING(100),
                allowNull: false
            },
            phone: {
                type: DataTypes.STRING(20)
            },
            createdAt: {
                type: DataTypes.DATE,
                allowNull: false,
                defaultValue: DataTypes.NOW,
                field: 'createdat'
            },
            updatedAt: {
                type: DataTypes.DATE,
                allowNull: false,
                defaultValue: DataTypes.NOW,
                field: 'updatedat'
            }
        }, {
            sequelize,
            modelName: 'Veterinarian',
            tableName: 'veterinarians'
        });
    }

    static associate(models) {
        Veterinarian.belongsToMany(
            models.Pet,
            {
                through: models.VeterinarianPet,
                foreignKey: 'vetId',
                otherKey: 'petId',
                as: 'pets'
            }
        );
    }
}