'use strict';

const app = require('./config/app');
const { testConnection } = require('./config/sequalize');

// Test database connection and then start the server
const startApp = async () => {
    await testConnection();
    app.initSever();
}

startApp();