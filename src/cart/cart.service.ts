import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Cart } from './schemas/cart.schema';
import { AddToCartDto, UpdateCartItemDto, CreateCartDto } from './dto/cart.dto';

@Injectable()
export class CartService {
  constructor(
    @InjectModel(Cart.name) private cartModel: Model<Cart>,
  ) {}

  async createCart(createCartDto: CreateCartDto): Promise<Cart> {
    let cart = await this.cartModel.findOne({ sessionId: createCartDto.sessionId }).exec();
    
    if (cart) {
      return cart;
    }

    const newCart = new this.cartModel({
      sessionId: createCartDto.sessionId,
      items: [],
      total: 0,
    });

    return await newCart.save();
  }

  async getCart(sessionId: string): Promise<Cart> {
    const cart = await this.cartModel
      .findOne({ sessionId })
      .populate('items.product')
      .exec();
    
    if (!cart) {
      throw new NotFoundException('Carrito no encontrado');
    }

    return cart;
  }

  async addToCart(sessionId: string, addToCartDto: AddToCartDto): Promise<Cart> {
    let cart = await this.cartModel
      .findOne({ sessionId })
      .populate('items.product')
      .exec();

    if (!cart) {
      const newCart = await this.createCart({ sessionId });
      cart = newCart as any;
    }

    const existingItem = cart!.items.find(
      (item) => item.product && item.product._id?.toString() === addToCartDto.productId,
    );

    if (existingItem) {
      existingItem.quantity += addToCartDto.quantity;
    } else {
      const cartItem: any = {
        product: addToCartDto.productId as any,
        quantity: addToCartDto.quantity,
        price: addToCartDto.price,
      };
      cart!.items.push(cartItem);
    }

    cart!.total = this.calculateTotal(cart!.items);
    return await cart!.save();
  }

  async updateCartItem(
    sessionId: string,
    productId: string,
    updateCartItemDto: UpdateCartItemDto,
  ): Promise<Cart> {
    const cart = await this.cartModel
      .findOne({ sessionId })
      .populate('items.product')
      .exec();

    if (!cart) {
      throw new NotFoundException('Carrito no encontrado');
    }

    const cartItem = cart.items.find(
      (item) => item.product && item.product._id?.toString() === productId,
    );

    if (!cartItem) {
      throw new NotFoundException('Producto no encontrado en el carrito');
    }

    cartItem.quantity = updateCartItemDto.quantity;
    cart.total = this.calculateTotal(cart.items);

    return await cart.save();
  }

  async removeFromCart(sessionId: string, productId: string): Promise<Cart> {
    const cart = await this.cartModel
      .findOne({ sessionId })
      .populate('items.product')
      .exec();

    if (!cart) {
      throw new NotFoundException('Carrito no encontrado');
    }

    cart.items = cart.items.filter(
      (item) => item.product && item.product._id?.toString() !== productId,
    );

    cart.total = this.calculateTotal(cart.items);
    return await cart.save();
  }

  async clearCart(sessionId: string): Promise<{ message: string }> {
    const cart = await this.cartModel.findOne({ sessionId }).exec();

    if (!cart) {
      throw new NotFoundException('Carrito no encontrado');
    }

    cart.items = [];
    cart.total = 0;
    await cart.save();

    return { message: 'Carrito vaciado correctamente' };
  }

  async deleteCart(sessionId: string): Promise<{ message: string }> {
    const cart = await this.cartModel.findOneAndDelete({ sessionId }).exec();

    if (!cart) {
      throw new NotFoundException('Carrito no encontrado');
    }

    return { message: 'Carrito eliminado correctamente' };
  }

  private calculateTotal(items: any[]): number {
    return items.reduce((total, item) => total + item.price * item.quantity, 0);
  }
}
