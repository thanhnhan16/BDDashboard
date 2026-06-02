import { PartialType } from '@nestjs/mapped-types';
import { CreateFiveSIssueDto } from './create-five_s_issue.dto';

export class UpdateFiveSIssueDto extends PartialType(CreateFiveSIssueDto) {}
