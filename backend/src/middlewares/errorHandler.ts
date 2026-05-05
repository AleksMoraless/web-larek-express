import { Request, Response } from 'express';
import NotFoundError from '../errors/not-found-error';

const errorHandler = (error: Error, _: Request, res: Response) => {
  if (error instanceof Error && error.message.includes('E11000')) {
    return res.status(409).json({
      message: 'Дублирование ключа',
    });
  }

  if (error.name === 'ValidationError') {
    return res.status(400).json({
      errors: [{ message: error.message }],
    });
  }

  if (error instanceof NotFoundError) {
    return res.status(404).json({
      message: error.message,
    });
  }

  return res.status(500).json({
    message: `Что-то пошло не так: ${error}`,
  });
};

export default errorHandler;
