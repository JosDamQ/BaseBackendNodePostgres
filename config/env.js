'use strict';

import { config } from "dotenv";
config();

const requiredEnvVars = [
    "DB_NAME",
    "DB_USER",
    "DB_PASSWORD",
    "DB_HOST",
    "DB_PORT",
    "PORT",
    "SECRET_KEY"
];

requiredEnvVars.forEach((varName) => {
    if (!process.env[varName]) {
        throw new Error(`Environment variable ${varName} is required but not set.`);
    }
});

export const env = {
    db: {
        name: process.env.DB_NAME,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
    },
    app: {
        port: process.env.PORT,
        secretKey: process.env.SECRET_KEY,
    }
}