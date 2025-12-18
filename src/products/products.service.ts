import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product } from './schemas/product.schema';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product.name) private productModel: Model<Product>,
  ) {}

  async create(createProductDto: CreateProductDto): Promise<Product> {
    const product = new this.productModel(createProductDto);
    return await product.save();
  }

  async findAll(page: number = 1, limit: number = 10, category?: string): Promise<{ data: Product[]; total: number }> {
    const skip = (page - 1) * limit;
    const query = category ? { category } : {};
    
    const data = await this.productModel
      .find(query)
      .populate('category')
      .skip(skip)
      .limit(limit)
      .exec();
    
    const total = await this.productModel.countDocuments(query).exec();
    
    return { data, total };
  }

  async findById(id: string): Promise<Product> {
    const product = await this.productModel.findById(id).populate('category').exec();
    if (!product) {
      throw new NotFoundException('Producto no encontrado');
    }
    return product;
  }

  async findByCategory(categoryId: string): Promise<Product[]> {
    return await this.productModel
      .find({ category: categoryId })
      .populate('category')
      .exec();
  }

  async update(id: string, updateProductDto: UpdateProductDto): Promise<Product> {
    const product = await this.productModel
      .findByIdAndUpdate(id, updateProductDto, { new: true })
      .populate('category')
      .exec();
    if (!product) {
      throw new NotFoundException('Producto no encontrado');
    }
    return product;
  }

  async remove(id: string): Promise<{ message: string }> {
    const product = await this.productModel.findByIdAndDelete(id).exec();
    if (!product) {
      throw new NotFoundException('Producto no encontrado');
    }
    return { message: 'Producto eliminado correctamente' };
  }

  async updateStock(id: string, quantity: number): Promise<Product> {
    const product = await this.findById(id);
    
    if (product.stock < quantity) {
      throw new BadRequestException('Stock insuficiente');
    }

    product.stock -= quantity;
    return await product.save();
  }

  async restoreStock(id: string, quantity: number): Promise<Product> {
    const product = await this.findById(id);
    product.stock += quantity;
    return await product.save();
  }

  async search(query: string): Promise<Product[]> {
    return await this.productModel
      .find({
        $or: [
          { name: { $regex: query, $options: 'i' } },
          { description: { $regex: query, $options: 'i' } },
        ],
      })
      .populate('category')
      .exec();
  }
}
