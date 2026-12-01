import { AppDataSource } from './data-source.js';
import app from './app.js';

const PORT = Number(process.env.PORT ?? 3000);

await AppDataSource.initialize();
console.log('Banco de dados conectado');

app.listen(PORT, () => {
    console.log(`API na porta ${PORT}`);
});
