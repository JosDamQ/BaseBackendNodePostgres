'use strict';

const { Sequelize } = require('sequelize');
const {env} = require('../config/env');

const sequelize = new Sequelize({
    database: env.db.name,
    username: env.db.user,
    password: env.db.password,
    host: env.db.host,
    port: env.db.port,
    dialect: 'postgres',
    logging: false,
})

const testConnection = async () => {
    try {
        await sequelize.authenticate();
        console.log('Connection has been established successfully.');
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
}

module.exports = { sequelize, testConnection };