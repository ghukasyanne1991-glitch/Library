import sequelize from './clients/db.sequelize.mysql.js';
import './models/index.js';

try {
    await sequelize.sync({ alter: true });
    console.log('Database synced');
    process.exit();
} catch (err) {
    console.error('Sync error:', err);
    process.exit(1);
}
