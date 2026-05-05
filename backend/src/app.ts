import express from 'express';
import { MongoClient } from 'mongodb';
import mongoose from 'mongoose';
import path from 'path';
import { errors } from 'celebrate';
import productRouter from './routes/productRoute';
import orderRouter from './routes/orderRoute';
import routeNotFound from './middlewares/route-not-found';
import errorHandler from './middlewares/errorHandler';
import { errorLogger, requestLogger } from './middlewares/logger';
import { PORT, DB_ADDRESS } from './config';

const cors = require('cors');

const client = new MongoClient(DB_ADDRESS!);
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use(requestLogger);
app.use('/product', productRouter(client));
app.use('/order', orderRouter(client));

app.use(errorLogger);
app.use(routeNotFound);
app.use(errors());
app.use(errorHandler);

(async () => {
  try {
    await client.connect();
    console.log('Connected to MongoDB');
    await mongoose.connect('mongodb://localhost:27017/weblarek');
    console.log('Mongoose connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Server is starting on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to connect to MongoDB:', error);
    process.exit(1);
  }
})();

process.on('SIGINT', async () => {
  await client.close();
  console.log('MongoDB connection closed');
  process.exit(0);
});
