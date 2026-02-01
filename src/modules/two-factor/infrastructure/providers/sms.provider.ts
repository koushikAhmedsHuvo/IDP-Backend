import axios from 'axios';
import { Injectable } from '@nestjs/common';

export interface ISmsProvider {
  send(phone: string, message: string): Promise<void>;
}

@Injectable()
export class TextbeltSmsProvider implements ISmsProvider {
  private endpoint = 'https://textbelt.com/text';

  async send(phone: string, message: string) {
    const key = process.env.TEXTBELT_KEY || 'textbelt';
    await axios.post(this.endpoint, { phone, message, key });
  }
}
