import { Module } from '@nestjs/common';
import { FiveSEvaluationsService } from './five_s_evaluations.service';
import { FiveSEvaluationsController } from './five_s_evaluations.controller';
import { FiveSEvaluation } from './entities/five_s_evaluation.entity';
import { TypeOrmModule } from '@nestjs/typeorm/dist/typeorm.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      FiveSEvaluation,
    ]),
  ],
  controllers: [FiveSEvaluationsController],
  providers: [FiveSEvaluationsService],
  exports: [FiveSEvaluationsService],
})
export class FiveSEvaluationsModule {}
