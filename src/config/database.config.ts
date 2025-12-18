import { MongooseModuleOptions } from '@nestjs/mongoose';

export const mongooseConfig = (): MongooseModuleOptions => {
  const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/tienda-ecommerce';
  
  return {
    uri: mongoUri,
  };
};
