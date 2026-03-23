import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { CancellationPublisherModule } from './cancellation-publisher/cancellation-publisher.module';
import { FileParsingModule } from './file-parsing/file-parsing.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    FileParsingModule,
    CancellationPublisherModule,
  ],
})
export class AppModule {}
