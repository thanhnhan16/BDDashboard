import { Module } from '@nestjs/common';
import { ImportHistoriesService } from './import_histories.service';
import { ImportHistoriesController } from './import_histories.controller';
import { FiveSEvaluation } from 'src/five_s_evaluations/entities/five_s_evaluation.entity';
import { FiveSIssue } from 'src/five_s_issues/entities/five_s_issue.entity';
import { ImportHistory } from './entities/import_history.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ImportHistory,
      FiveSIssue,
      FiveSEvaluation,
    ]),
  ],
  controllers: [ImportHistoriesController],
  providers: [ImportHistoriesService],
})
export class ImportHistoriesModule {}
