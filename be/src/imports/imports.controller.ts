import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';

import { FileInterceptor } from '@nestjs/platform-express';
import { ImportsService } from './imports.service';

@Controller('imports')
export class ImportsController {
  constructor(
    private readonly importsService: ImportsService,
  ) {}

  @Post('5s')
  @UseInterceptors(FileInterceptor('file'))
  async upload5SFile(
    @UploadedFile() file: Express.Multer.File,
  ) {
   return this.importsService.import5S(file);
  }

  @Post('update-5s')
  @UseInterceptors(FileInterceptor('file'))
  async update5S(
    @UploadedFile()file: Express.Multer.File,
  ) {
    return this.importsService.update5S(file);
  }

  @Get('pending')
  getPendingImports() {
    return this.importsService.getPending();
  }

  @Patch(':id/approve')
  approveImport(@Param('id') id: string) {
    return this.importsService.approve(+id);
  }

  @Patch(':id/reject')
  rejectImport( @Param('id' ) id: string) {
  return this.importsService.reject(+id);
}
}