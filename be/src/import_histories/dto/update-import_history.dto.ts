import { PartialType } from '@nestjs/mapped-types';
import { CreateImportHistoryDto } from './create-import_history.dto';

export class UpdateImportHistoryDto extends PartialType(CreateImportHistoryDto) {}
