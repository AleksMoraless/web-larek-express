import { Request, Response } from 'express';
import NotFoundError from '../errors/not-found-error';
import ConflictError from '../errors/conflict-error';
import BadRequestError from '../errors/bad-request-error';

const errorHandler = (error: Error, _: Request, res: Response) => {
  if (error instanceof ConflictError && error.message.includes('E11000') ) {
    return res.status(error.statusCode).json({
      message: error.message,
    });
  }

  if (error instanceof BadRequestError && error.name === 'ValidationError') {
    return res.status(error.statusCode).json({
      errors: [{ message: error.message }],
    });
  }

  if (error instanceof NotFoundError) {
    return res.status(error.statusCode).json({
      message: error.message,
    });
  }

  return res.status(500).json({
    message: `Что-то пошло не так: ${error}`,
  });
};

export default errorHandler;
