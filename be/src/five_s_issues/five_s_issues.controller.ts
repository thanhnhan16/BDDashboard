import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { FiveSIssuesService } from './five_s_issues.service';
import { CreateFiveSIssueDto } from './dto/create-five_s_issue.dto';
import { UpdateFiveSIssueDto } from './dto/update-five_s_issue.dto';

@Controller('five_s_issues')
export class FiveSIssuesController {
  constructor(private readonly fiveSIssuesService: FiveSIssuesService) {}

  @Post()
  create(@Body() createFiveSIssueDto: CreateFiveSIssueDto) {
    return this.fiveSIssuesService.create(createFiveSIssueDto);
  }

  @Get()
  findAll() {
    return this.fiveSIssuesService.findAll();
  }

  @Get('latest/:departmentCode')
  getLatestDashboardData(@Param('departmentCode') departmentCode: string) {
    return this.fiveSIssuesService.getLatestDashboardData(departmentCode);
  }
   @Get('latestResolvedRate/:departmentCode')
  getLatestResolvedRate(@Param('departmentCode') departmentCode: string) {
    return this.fiveSIssuesService.getLatestResolvedRate(departmentCode);
  }

  @Get('trend/:departmentCode')
  getTrendData(@Param('departmentCode') departmentCode: string) {
    return this.fiveSIssuesService.getTrendData(departmentCode);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.fiveSIssuesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateFiveSIssueDto: UpdateFiveSIssueDto) {
    return this.fiveSIssuesService.update(+id, updateFiveSIssueDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.fiveSIssuesService.remove(+id);
  }
}
