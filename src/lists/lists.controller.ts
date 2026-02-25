import { Body, Controller, Get, Post } from '@nestjs/common';
import { ListsService } from './lists.service';
import { ListItem } from './models/lists.interfaces';
import type { AddItemDTO, AddItemFromTextDTO } from './models/lists.dto';

@Controller('items')
export class ListsController {
  constructor(private readonly listsService: ListsService) {}

  @Get()
  public getItems(): Promise<ListItem[]> {
    return this.listsService.getItems();
  }

  @Post('add')
  public addItem(@Body() dto: AddItemDTO): Promise<ListItem> {
    return this.listsService.addItem(dto.title);
  }

  @Post('ai')
  public addFromAi(@Body() dto: AddItemFromTextDTO): Promise<ListItem> {
    return this.listsService.addItemFromText(dto.text);
  }
}
