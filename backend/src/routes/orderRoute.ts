import { Router } from 'express';
import { MongoClient } from 'mongodb';
import { OrderController } from '../controllers/order';
import orderRouteValidator from '../middlewares/orderValidator';

const createOrderRouter = (client: MongoClient) => {
  const router = Router();
  const orderController = new OrderController(client);

  router.post('/', orderRouteValidator, orderController.createOrder);

  return router;
};

export default createOrderRouter;
