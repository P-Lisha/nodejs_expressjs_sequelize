const sequelize = require('../config/database');
const Student = require('./students.models');

// connect and sync
(async () => {
    try {
        await sequelize.authenticate();
        console.log('Database connected');
        await sequelize.sync();
        console.log(' Models synced');
    } catch (error) {
        console.error('Database error:', error);
    }
})();

module.exports = { Student, sequelize };
