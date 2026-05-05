import mongoose from 'mongoose';

const Category = {
  softskill: 'софт-скил',
  hardskill: 'хард-скил',
  others: 'другое',
  extra: 'дополнительное',
  button: 'кнопка',
}

export type Category = typeof Category[keyof typeof Category];

export interface IImage {
  fileName: string,
  originalName: string;
}

export interface IProduct {
    title: string;
    image: IImage;
    category: Category;
    description: string;
    price: number | null;
}

const imageSchema = new mongoose.Schema<IImage>({
  fileName: {
    type: String,
    required: [true, 'Поле "fileName" должно быть заполнено'],
  },
  originalName: {
    type: String,
    required: [true, 'Поле "originalName" должно быть заполнено'],
  },
});

export const productSchema = new mongoose.Schema<IProduct>({
  title: {
    type: String,
    required: [true, 'Поле "title" должно быть заполнено'],
    minlength: [2, 'Минимальная длина поля "title" - 2'],
    maxlength: [30, 'Максимальная длина поля "title" - 30'],
    unique: true,
  },
  image: {
    type: imageSchema,
    required: true,
  },
  category: {
    type: String,
    enum: Object.values(Category),
    required: [true, 'Поле "category" должно быть заполнено'],
  },
  description: {
    type: String,
    required: false,
  },
  price: {
    type: Number,
    required: false,
    default: null,
    min: [0, 'Цена не может быть отрицательной'],
  },
});

export default mongoose.model<IProduct>('product', productSchema);
