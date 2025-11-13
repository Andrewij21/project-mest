import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello, saya lagi belajar nest';
  }
  getGoodBye(): string {
    return 'Goodbye, sampai jumpa lagi';
  }
}
