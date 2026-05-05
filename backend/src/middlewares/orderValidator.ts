import { celebrate, Joi, Segments } from 'celebrate';

const orderSchema = Joi.object({
  payment: Joi.string()
    .required()
    .valid('card', 'online')
    .messages({
      'any.only': 'Payment должен быть "card" или "online"',
      'any.required': 'Payment обязателен',
    }),
  email: Joi.string()
    .required()
    .email()
    .messages({
      'string.email': 'Введите корректный email',
      'any.required': 'Email обязателен',
    }),
  phone: Joi.string().required(),
  address: Joi.string().required(),
  total: Joi.number().required().positive(),
  items: Joi.array().items(Joi.string().pattern(/^[0-9a-fA-F]{24}$/)).required().min(1),
});

const orderRouteValidator = celebrate({
  [Segments.BODY]: orderSchema,
});

export default orderRouteValidator;
