import { Injectable } from '@nestjs/common';
import { CreateImportHistoryDto } from './dto/create-import_history.dto';
import { UpdateImportHistoryDto } from './dto/update-import_history.dto';
import { ImportHistory } from './entities/import_history.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class ImportHistoriesService {
  constructor(
  @InjectRepository(ImportHistory)
  private importHistoryRepo:Repository<ImportHistory>,
  ){}

  async getPending() {
  return this.importHistoryRepo
    .find({
      where: { status: 'PENDING', },
      order: { created_at: 'DESC', },
    });
  }

  async findAll() {
  return this.importHistoryRepo
    .find({
      order: { created_at: 'DESC', },
    });
  }

  async getApproved() {
  return this.importHistoryRepo
    .find({
      where: { status: 'APPROVED', },
      order: { created_at: 'DESC', },
    });
  }

  async getRejected() {
  return this.importHistoryRepo
    .find({
      where: { status: 'REJECTED', },
      order: { created_at: 'DESC', },
    });
  }

  create(createImportHistoryDto: CreateImportHistoryDto) {
    return 'This action adds a new importHistory';
  }


  findOne(id: number) {
    return `This action returns a #${id} importHistory`;
  }

  update(id: number, updateImportHistoryDto: UpdateImportHistoryDto) {
    return `This action updates a #${id} importHistory`;
  }

  remove(id: number) {
    return `This action removes a #${id} importHistory`;
  }
}
