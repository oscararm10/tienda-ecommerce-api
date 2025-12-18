import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { CartService } from './cart.service';
import { AddToCartDto, UpdateCartItemDto, CreateCartDto } from './dto/cart.dto';

@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Post()
  createCart(@Body() createCartDto: CreateCartDto) {
    return this.cartService.createCart(createCartDto);
  }

  @Get(':sessionId')
  getCart(@Param('sessionId') sessionId: string) {
    return this.cartService.getCart(sessionId);
  }

  @Post(':sessionId/items')
  addToCart(@Param('sessionId') sessionId: string, @Body() addToCartDto: AddToCartDto) {
    return this.cartService.addToCart(sessionId, addToCartDto);
  }

  @Put(':sessionId/items/:productId')
  updateCartItem(
    @Param('sessionId') sessionId: string,
    @Param('productId') productId: string,
    @Body() updateCartItemDto: UpdateCartItemDto,
  ) {
    return this.cartService.updateCartItem(sessionId, productId, updateCartItemDto);
  }

  @Delete(':sessionId/items/:productId')
  removeFromCart(@Param('sessionId') sessionId: string, @Param('productId') productId: string) {
    return this.cartService.removeFromCart(sessionId, productId);
  }

  @Delete(':sessionId/clear')
  clearCart(@Param('sessionId') sessionId: string) {
    return this.cartService.clearCart(sessionId);
  }

  @Delete(':sessionId')
  deleteCart(@Param('sessionId') sessionId: string) {
    return this.cartService.deleteCart(sessionId);
  }
}
