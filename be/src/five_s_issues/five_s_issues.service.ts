import { Injectable } from '@nestjs/common';
import { CreateFiveSIssueDto } from './dto/create-five_s_issue.dto';
import { UpdateFiveSIssueDto } from './dto/update-five_s_issue.dto';
import { FiveSIssue } from './entities/five_s_issue.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm/dist/common/typeorm.decorators';

@Injectable()
export class FiveSIssuesService {
  constructor(
    @InjectRepository(FiveSIssue)
    private fiveSIssueRepository: Repository<FiveSIssue>,
  ) {}
  create(createFiveSIssueDto: CreateFiveSIssueDto) {
    return 'This action adds a new fiveSIssue';
  }

  findAll() {
    return this.fiveSIssueRepository.find();
  }

  async getLatestDashboardData(departmentCode: string) {
    // Lấy ra mốc thời gian gần nhất
    const latestPeriod = await this.fiveSIssueRepository
      .createQueryBuilder('issue')
      .select(['issue.report_year', 'issue.report_month'])
      .orderBy('issue.report_year', 'DESC')
      .addOrderBy('issue.report_month', 'DESC')
      .getOne(); 

    // Nếu database hoàn toàn trống (chưa có lần import nào)
    if (!latestPeriod) {
      return [];
    }

    // Lấy thông tin dựa và mốc thời gian
    const dashboardData = await this.fiveSIssueRepository
      .createQueryBuilder('issue')
      .where('issue.report_year = :year', { year: latestPeriod.report_year })
      .andWhere('issue.report_month = :month', { month: latestPeriod.report_month })
      .andWhere('issue.department_code = :deptCode', { deptCode: departmentCode })
      .getMany(); // Lấy LÊN HẾT tất cả các dòng thỏa mãn điều kiện

    return dashboardData;
  }

  async getLatestResolvedRate(departmentCode: string) {
    const data= await this.getLatestDashboardData(departmentCode);
    const resolvedRate = data.length > 0 ? data[0].resolved_rate : 0;
    return resolvedRate;
  }

  async getTrendData(departmentCode: string) {
  // BƯỚC 1: Tìm mốc thời gian (Năm và Tháng) gần đây nhất của hệ thống/khoa để biết "hiện tại" là đến tháng mấy
  const latestPeriod = await this.fiveSIssueRepository
    .createQueryBuilder('issue')
    .select(['issue.report_year', 'issue.report_month'])
    .where('issue.department_code = :departmentCode', { departmentCode }) // Lọc theo khoa để tìm tháng mới nhất của khoa đó
    .orderBy('issue.report_year', 'DESC')
    .addOrderBy('issue.report_month', 'DESC')
    .getOne();

  // Nếu khoa này chưa từng có dữ liệu import nào
  if (!latestPeriod) {
    return [];
  }

  // BƯỚC 2: Lấy tất cả các tháng từ tháng 1 đến tháng "hiện tại" của năm đó
 const trendData = await this.fiveSIssueRepository
  .createQueryBuilder('issue')
  .select([
        'issue.resolved_rate',
      ])
  .where('issue.department_code = :departmentCode', { departmentCode })
  .andWhere('issue.report_year = :year', { year: latestPeriod.report_year })
  // Tách câu lệnh BETWEEN ra thành 2 điều kiện tường minh
  .andWhere('issue.report_month >= 1')
  .andWhere('issue.report_month <= :latestMonth', { latestMonth: latestPeriod.report_month }) 
  .orderBy('issue.report_month', 'ASC')
  .getMany();

  return trendData;
}

  findOne(id: number) {
    return `This action returns a #${id} fiveSIssue`;
  }

  update(id: number, updateFiveSIssueDto: UpdateFiveSIssueDto) {
    return `This action updates a #${id} fiveSIssue`;
  }

  remove(id: number) {
    return `This action removes a #${id} fiveSIssue`;
  }
}
