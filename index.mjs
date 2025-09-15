import express from 'express';
import APIRouter from './router/api.router.mjs';

const app = express();

app.use(express.static('./public'));

app.use('/api', APIRouter);

app.listen(4000, () => {
    console.log('server start on http://localhost:4000');
})