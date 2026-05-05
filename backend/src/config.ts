require('dotenv').config();

export const {
  PORT = 3000,
  DB_ADDRESS = 'mongodb://localhost:27017/weblarek',
} = process.env;
