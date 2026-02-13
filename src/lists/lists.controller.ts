import { Controller, Get } from '@nestjs/common';
import { ListsService } from './lists.service';
import { ListItem } from './models/lists.interfaces';

@Controller('items')
export class ListsController {
  constructor(private readonly listsService: ListsService) {}

  @Get()
  public getItems(): Promise<ListItem[]> {
    return this.listsService.getItems();
  }
}
