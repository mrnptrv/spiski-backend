import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ListsModule } from './lists/lists.module';
import { AiModule } from './ai/ai.module';

@Module({
  imports: [ListsModule, AiModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
