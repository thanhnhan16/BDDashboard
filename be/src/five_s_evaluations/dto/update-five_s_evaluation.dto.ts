import { PartialType } from '@nestjs/mapped-types';
import { CreateFiveSEvaluationDto } from './create-five_s_evaluation.dto';

export class UpdateFiveSEvaluationDto extends PartialType(CreateFiveSEvaluationDto) {}
