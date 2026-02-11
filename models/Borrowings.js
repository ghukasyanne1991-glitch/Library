import { Model, DataTypes } from 'sequelize';
import sequelize from '../clients/db.sequelize.mysql.js';

class Borrowings extends Model {}

Borrowings.init({
    id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
    borrowDate: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    },
    returnDate: DataTypes.DATE,
    status: {
        type: DataTypes.STRING,
        defaultValue: 'borrowed'
    }
}, {
    sequelize,
    modelName: 'borrowings',
    tableName: 'borrowings',
    timestamps: true
});

export default Borrowings;
