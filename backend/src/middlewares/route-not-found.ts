import { Request, Response, NextFunction } from 'express';
import NotFoundError from '../errors/not-found-error';

const routeNotFound = (req: Request, _: Response, next: NextFunction) => {
  return next(new NotFoundError(`Маршрут ${req.method} ${req.originalUrl} не найден`));
};

export default routeNotFound;
