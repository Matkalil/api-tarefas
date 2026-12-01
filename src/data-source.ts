import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { readFileSync } from 'node:fs';
import { Tarefa } from './entities/Tarefa.js';

export const AppDataSource = new DataSource({
    type: 'postgres',
    host: process.env.DB_HOST!,
    port: Number(process.env.DB_PORT),
    username: process.env.DB_USER!,
    password: process.env.DB_PASSWORD!,
    database: process.env.DB_NAME!,
    ssl: { ca: readFileSync('ca.pem', 'utf-8')},
    entities: [Tarefa],
    migrations: ['src/migrations/*.ts'],
    synchronize: false,
    logging: process.env.DB_LOGGING === 'true',
});
