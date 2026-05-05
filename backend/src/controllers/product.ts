import { NextFunction, Request, Response } from 'express';
import { MongoClient } from 'mongodb';
import ProductModel from '../models/productModel';
import BadRequestError from '../errors/bad-request-error';
import ConflictError from '../errors/conflict-error';

class ProductController {
  private client: MongoClient;

  constructor(client: MongoClient) {
    this.client = client;
  }

  getProducts = async (_: Request, res: Response, next: NextFunction) => {
    try {
      const db = this.client.db();
      const products = db.collection('products');
      const allProducts = await products.find({}).toArray();
      return res.status(200).json({
        items: allProducts,
        total: allProducts.length,
      });
    } catch (error) {
      return next(error);
    }
  };

  static async createProduct(_: Request, res: Response, next: NextFunction) {
    return (ProductModel.create({
      description: 'Будет стоять над душой и не давать прокрастинировать.',
      image: {
        fileName: '/images/Asterisk_2.png',
        originalName: 'Asterisk_2.png',
      },
      title: 'Мамка-таймер',
      category: 'софт-скил',
      price: null,
    }))
      .then((product) => res.send(product))
      .catch((err: Error) => {
        if (err instanceof Error && err.message.includes('E11000')) {
          return next(new ConflictError(err.message));
        }
        return next(new BadRequestError(err.message));
      });
  }
}

export default ProductController;
