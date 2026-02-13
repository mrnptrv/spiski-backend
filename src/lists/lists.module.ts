import { Module } from '@nestjs/common';
import { ListsController } from './lists.controller';
import { ListsService } from './lists.service';
import { MemoryListsRepository } from './repository/memory-lists.repository';
import { LISTS_REPOSITORY } from './constants/lists.tokens';

@Module({
  controllers: [ListsController],
  providers: [
    ListsService,
    {
      provide: LISTS_REPOSITORY,
      useClass: MemoryListsRepository,
    },
  ],
})
export class ListsModule {}
