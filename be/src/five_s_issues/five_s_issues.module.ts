import { Module } from '@nestjs/common';
import { FiveSIssuesService } from './five_s_issues.service';
import { FiveSIssuesController } from './five_s_issues.controller';
import { FiveSIssue } from './entities/five_s_issue.entity';
import { TypeOrmModule } from '@nestjs/typeorm/dist/typeorm.module';

@Module({
   imports: [
    TypeOrmModule.forFeature([
      FiveSIssue,
    ]),
  ],
  controllers: [FiveSIssuesController],
  providers: [FiveSIssuesService],
   exports: [FiveSIssuesService],
})
export class FiveSIssuesModule {}
