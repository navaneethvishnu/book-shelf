import express from 'express';
import routes from './routes/index.js';
import apiRoutes from './routes/api.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.use('/', routes);
app.use('/api', apiRoutes);
app.use(errorHandler);

export default app;
