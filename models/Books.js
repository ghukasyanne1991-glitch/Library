import { Model, DataTypes } from 'sequelize';
import sequelize from '../clients/db.sequelize.mysql.js';

class Books extends Model {}

Books.init({
    id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    isbn: {
        type: DataTypes.STRING(13),
        allowNull: false,
        unique: true,
        validate: { len: [13, 13] }
    },
    publishedYear: {
        type: DataTypes.INTEGER,
        validate: {
            min: 1000,
            max: new Date().getFullYear()
        }
    },
    genre: DataTypes.STRING,
    price: DataTypes.DECIMAL(10,2),
    coverImage: {
        type: DataTypes.STRING,
        defaultValue: 'default-cover.jpg'
    }
}, {
    sequelize,
    modelName: 'books',
    tableName: 'books',
    timestamps: true
});

export default Books;
