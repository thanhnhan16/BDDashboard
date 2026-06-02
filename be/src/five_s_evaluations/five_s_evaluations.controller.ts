import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { FiveSEvaluationsService } from './five_s_evaluations.service';
import { CreateFiveSEvaluationDto } from './dto/create-five_s_evaluation.dto';
import { UpdateFiveSEvaluationDto } from './dto/update-five_s_evaluation.dto';

@Controller('five_s_evaluations')
export class FiveSEvaluationsController {
  constructor(private readonly service: FiveSEvaluationsService) {}

   @Post()
  create(@Body() body: any) {
    return this.service.create(body);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get('latest/:departmentCode')
  getLatestDashboardData(@Param('departmentCode') departmentCode: string) {
    return this.service.getLatestDashboardData(departmentCode);
  }

  @Get('latestFailureRate/:departmentCode')
  getLatestFailureRate(@Param('departmentCode') departmentCode: string) {
    return this.service.getLatestFailureRate(departmentCode);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateFiveSEvaluationDto: UpdateFiveSEvaluationDto) {
    return this.service.update(+id, updateFiveSEvaluationDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(+id);
  }
}
