import { MongoClient, ObjectId } from 'mongodb';
import { Request, Response, NextFunction } from 'express';
import { faker } from '@faker-js/faker';
import { IProduct } from '../models/productModel';
import BadRequestError from '../errors/bad-request-error';

const PayMethod = {
  Card: 'card',
  Online: 'online',
} as const;

export type PayMethod = typeof PayMethod[keyof typeof PayMethod];

export interface IOrder {
  payment: PayMethod;
  email: string;
  phone: string;
  address: string;
  total: number;
  items: string[];
}

export class OrderController {
  private client: MongoClient;

  private epsilon = 0.01;

  constructor(client: MongoClient) {
    this.client = client;
  }

  createOrder = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const order: IOrder = req.body;
      const targetIds = order.items.map((id) => new ObjectId(id));

      const db = this.client.db();
      const products = db.collection<IProduct>('products');

      const foundProducts: IProduct[] = await products.find({
        _id: { $in: targetIds },
      }).toArray();

      if (targetIds.length === foundProducts.length) {
        let sum = 0;

        for (let i = 0; i < foundProducts.length; i + 1) {
          if (foundProducts[i].price === null) {
            sum = 0;
            return next(new BadRequestError(`price is null for item: ${foundProducts[i].title}`));
          }

          sum += foundProducts[i].price!;
        }
        if (Math.abs(sum - order.total) < this.epsilon) {
          res.status(200).json({
            id: faker.string.uuid(),
            total: order.total,
          });
        } else {
          return next(new BadRequestError('total sums aren\'t equal'));
        }
      } else {
        return next(new BadRequestError('id товаров не найдены в базе'));
      }
      return next();
    } catch (error) {
      return next(error);
    }
  };
}
