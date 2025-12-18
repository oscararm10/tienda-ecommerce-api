import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Bienvenido a la API de Tienda de Productos 🛍️';
  }

  health(): { status: string; message: string } {
    return {
      status: 'ok',
      message: 'API en funcionamiento',
    };
  }
}
