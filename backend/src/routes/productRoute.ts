import { Router } from 'express';
import { MongoClient } from 'mongodb';
import ProductController from '../controllers/product';
import productRouteValidator from '../middlewares/productValidator';

const createProductRouter = (client: MongoClient) => {
  const router = Router();
  const productController = new ProductController(client);

  router.get('/', productController.getProducts);
  router.post('/', productRouteValidator, productController.createProduct);

  return router;
};

export default createProductRouter;
