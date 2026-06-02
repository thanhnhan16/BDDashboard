import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ImportHistoriesService } from './import_histories.service';
import { CreateImportHistoryDto } from './dto/create-import_history.dto';
import { UpdateImportHistoryDto } from './dto/update-import_history.dto';

@Controller('import_histories')
export class ImportHistoriesController {
  constructor(private readonly importHistoriesService: ImportHistoriesService) {}

  @Get('pending')
  getPendingImports() {
    return this.importHistoriesService.getPending();
  }

  @Get('approved')
  getApprovedImports() {
    return this.importHistoriesService.getApproved();
  }

  @Get('rejected')
  getRejectedImports() {
    return this.importHistoriesService.getRejected();
  }

  @Post()
  create(@Body() createImportHistoryDto: CreateImportHistoryDto) {
    return this.importHistoriesService.create(createImportHistoryDto);
  }

  @Get()
  findAll() {
    return this.importHistoriesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.importHistoriesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateImportHistoryDto: UpdateImportHistoryDto) {
    return this.importHistoriesService.update(+id, updateImportHistoryDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.importHistoriesService.remove(+id);
  }
}
