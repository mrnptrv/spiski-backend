import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { ListItem } from './models/lists.interfaces';
import { ErrorCode, ErrorMessage } from './constants/errors.constants';
import { LISTS_REPOSITORY } from './constants/lists.tokens';
import type { ListsRepository } from './repository/lists.repository';
import { AiService } from 'src/ai/ai.service';

@Injectable()
export class ListsService {
  constructor(
    @Inject(LISTS_REPOSITORY)
    private readonly repository: ListsRepository,
    private readonly aiService: AiService,
  ) {}

  public getItems(): Promise<ListItem[]> {
    const items = this.repository.getItems();

    if (!items) {
      throw new NotFoundException(ErrorMessage[ErrorCode.ListNotFound]);
    }

    return this.repository.getItems();
  }

  public addItem(title: string, isUrgent?: boolean, store?: string): Promise<ListItem> {
    return this.repository.addItem(title, isUrgent ?? false, store);
  }

  public async addItemFromText(text: string): Promise<ListItem> {
    const parsed = await this.aiService.parseItem(text);

    if (!parsed) {
      throw new Error('AI failed to parse item');
    }

    return this.addItem(parsed.title, parsed.isUrgent, parsed.store);
  }

}
