import { celebrate, Joi, Segments } from 'celebrate';
import { Category } from '../models/productModel';

const productSchema = Joi.object({
  title: Joi.string()
    .required()
    .min(2)
    .max(30),
  image: Joi.object({
    fileName: Joi.string().required(),
    originalName: Joi.string().required(),
  })
    .required(),
  category: Joi.string()
    .valid(...Object.values(Category))
    .required(),
  description: Joi.string(),
  price: Joi.number()
    .default(null)
    .positive()
    .allow(null),
});

const productRouteValidator = celebrate({
  [Segments.BODY]: productSchema,
});

export default productRouteValidator;
