import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { ListItem } from './models/lists.interfaces';
import { ErrorCode, ErrorMessage } from './constants/errors.constants';
import { LISTS_REPOSITORY } from './constants/lists.tokens';
import type { ListsRepository } from './repository/lists.repository';

@Injectable()
export class ListsService {
  constructor(
    @Inject(LISTS_REPOSITORY)
    private readonly repository: ListsRepository,
  ) {}

  public getItems(): Promise<ListItem[]> {
    const items = this.repository.getItems();

    if (!items) {
      throw new NotFoundException(ErrorMessage[ErrorCode.ListNotFound]);
    }

    return this.repository.getItems();
  }
}
