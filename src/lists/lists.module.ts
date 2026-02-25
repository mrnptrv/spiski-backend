import { Module } from '@nestjs/common';
import { ListsController } from './lists.controller';
import { ListsService } from './lists.service';
import { MemoryListsRepository } from './repository/memory-lists.repository';
import { LISTS_REPOSITORY } from './constants/lists.tokens';
import { HttpModule } from '@nestjs/axios';
import { AiService } from 'src/ai/ai.service';

@Module({
  imports: [HttpModule],
  controllers: [ListsController],
  providers: [
    ListsService,
    {
      provide: LISTS_REPOSITORY,
      useClass: MemoryListsRepository,
    },
    AiService,
  ],
})
export class ListsModule {}
