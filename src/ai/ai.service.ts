import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class AiService {
  constructor(private readonly http: HttpService) {}

  public async parseItem(text: string) {
    const prompt = `
      You are a JSON generator.

      Extract shopping item info from the text.

      Rules:
      - "title" is required.
      - "store" is string or null.
      - "isUrgent" must be boolean.
      - If text contains words like "urgent", "now", "today", set isUrgent to true.
      - Otherwise set isUrgent to false.
      - Return ONLY valid JSON.
      - No explanations.
      - No markdown.

      Format:
      {
        "title": string,
        "store": string | null,
        "isUrgent": boolean
      }

      Text:
      "${text}"
    `;

    const response = await firstValueFrom(
      this.http.post('http://localhost:11434/api/generate', {
        model: 'phi3:mini',
        prompt,
        stream: false,
      }),
    );

    const raw = response.data.response;

    const cleaned = raw
      .replace(/```json/g, '')
      .replace(/```/g, '')
      .trim();

    try {
      return JSON.parse(cleaned);
    } catch {
      return null;
    }
  }
}
