import { Injectable } from '@nestjs/common';
import { CreateFiveSEvaluationDto } from './dto/create-five_s_evaluation.dto';
import { UpdateFiveSEvaluationDto } from './dto/update-five_s_evaluation.dto';
import { FiveSEvaluation } from './entities/five_s_evaluation.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class FiveSEvaluationsService {
  
    constructor(
    @InjectRepository(FiveSEvaluation)
    private repo: Repository<FiveSEvaluation>,
  ) {}

  async create(data: Partial<FiveSEvaluation>) {
    const item = this.repo.create(data);

    return this.repo.save(item);
  }

  findAll() {
    return this.repo.find();
  }

    async getLatestDashboardData(departmentCode: string) {
    // Lấy ra mốc thời gian gần nhất
    const latestPeriod = await this.repo
      .createQueryBuilder('evaluation')
      .select(['evaluation.report_year', 'evaluation.report_month'])
      .orderBy('evaluation.report_year', 'DESC')
      .addOrderBy('evaluation.report_month', 'DESC')
      .getOne(); 

    // Nếu database hoàn toàn trống (chưa có lần import nào)
    if (!latestPeriod) {
      return [];
    }

    // Lấy thông tin dựa và mốc thời gian
    const dashboardData = await this.repo
      .createQueryBuilder('evaluation')
      .where('evaluation.report_year = :year', { year: latestPeriod.report_year })
      .andWhere('evaluation.report_month = :month', { month: latestPeriod.report_month })
      .andWhere('evaluation.department_code = :deptCode', { deptCode: departmentCode })
      // .orderBy('department.name', 'ASC') // Sắp xếp tên khoa phòng từ A-Z cho đẹp dashboard
      .getMany(); // Lấy LÊN HẾT tất cả các dòng thỏa mãn điều kiện

    return dashboardData;
  }

  async getLatestFailureRate(departmentCode: string) {
    const data= await this.getLatestDashboardData(departmentCode);
    let failureRate = 100;
    for (const item of data) {
      failureRate -= item.passed_rate ?? 0;
    }
    return failureRate;
  }

  findOne(id: number) {
    return `This action returns a #${id} fiveSEvaluation`;
  }

  update(id: number, updateFiveSEvaluationDto: UpdateFiveSEvaluationDto) {
    return `This action updates a #${id} fiveSEvaluation`;
  }

  remove(id: number) {
    return `This action removes a #${id} fiveSEvaluation`;
  }
}
