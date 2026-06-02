import { Module } from '@nestjs/common';
import { ImportsService } from './imports.service';
import { ImportsController } from './imports.controller';
import { FiveSIssue } from 'src/five_s_issues/entities/five_s_issue.entity';
import { FiveSEvaluation } from 'src/five_s_evaluations/entities/five_s_evaluation.entity';
import { Department } from 'src/departments/entities/department.entity';
import { TypeOrmModule } from '@nestjs/typeorm/dist/typeorm.module';
import { ImportHistory } from 'src/import_histories/entities/import_history.entity';

@Module({
   imports: [
    TypeOrmModule.forFeature([
      Department,
      FiveSEvaluation,
      FiveSIssue,
      ImportHistory,
    ]),
  ],
  controllers: [ImportsController],
  providers: [ImportsService],
})
export class ImportsModule {}
