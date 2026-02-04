"use strict";
exports.__esModule = true;
var dotenv = require("dotenv");
dotenv.config();
var config = {
    type: 'mysql',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '3306'),
    username: process.env.DB_USERNAME || 'root',
    password: process.env.DB_PASSWORD || 'password',
    database: process.env.DB_DATABASE || 'muyfadu',
    entities: ['src/models/*.entity{.ts,.js}'],
    synchronize: false,
    migrations: ['src/migrations/**/*.ts'],
    cli: {
        migrationsDir: 'src/migrations'
    },
    migrationsRun: false
};
exports["default"] = config;
