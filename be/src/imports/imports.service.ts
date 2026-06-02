import { Injectable } from '@nestjs/common';
import * as ExcelJS from 'exceljs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Department } from '../departments/entities/department.entity';
import { FiveSEvaluation } from '../five_s_evaluations/entities/five_s_evaluation.entity';
import { FiveSIssue } from '../five_s_issues/entities/five_s_issue.entity';
import { DataSource } from 'typeorm';
import { ImportHistory } from 'src/import_histories/entities/import_history.entity';

@Injectable()
export class ImportsService {
   constructor(
    @InjectRepository(Department)
    private departmentRepo: Repository<Department>,

    @InjectRepository(FiveSEvaluation)
    private evaluationRepo: Repository<FiveSEvaluation>,

    @InjectRepository(FiveSIssue)
    private issueRepo: Repository<FiveSIssue>,

    @InjectRepository(ImportHistory)
    private importHistoryRepo:Repository<ImportHistory>,

     private dataSource:
    DataSource,
  ) {}

//   async import5S(file: Express.Multer.File) {

//     const workbook = new ExcelJS.Workbook();

//     await workbook.xlsx.load(file.buffer as any);

//     const evaluationSheet =
//   workbook.getWorksheet(1);

// const issueSheet =
//   workbook.getWorksheet(2);

// if (!evaluationSheet) {
//   throw new Error(
//     'Không tìm thấy sheet đánh giá',
//   );
// }

// if (!issueSheet) {
//   throw new Error(
//     'Không tìm thấy sheet issue',
//   );
// }

//     // =========================
//     // SHEET 1
//     // =========================
//     const now = new Date();

//     for (
//       let rowNumber = 2;
//       rowNumber <= evaluationSheet.rowCount;
//       rowNumber++
//     ) {

//       const row =
//         evaluationSheet.getRow(rowNumber);

//       const departmentName =
//         row.getCell(1).value?.toString().trim();
        
//       const month =
//         row.getCell(2).value?.toString().trim();

//       const criterion =
//         row.getCell(3).value?.toString().trim();

//       const result =
//         row.getCell(4).value?.toString().trim();

//       if (!departmentName) continue;

//       const department =
//         await this.departmentRepo.findOne({
//           where: {
//             name: departmentName,
//           },
//         });

//       if (!department) {
//         console.log(
//           `Không tìm thấy khoa: ${departmentName}`,
//         );

//         continue;
//       }

//       await this.evaluationRepo.save({
//         department_code:
//           department.department_code,
//         report_month: Number(month),
//         report_year: now.getFullYear(),
//         criterion_name: criterion,
//         is_passed:
//           result === 'Đạt',
//       });
//     }

//     // =========================
//     // SHEET 2
//     // =========================

//     for (
//       let rowNumber = 2;
//       rowNumber <= issueSheet.rowCount;
//       rowNumber++
//     ) {

//       const row =
//         issueSheet.getRow(rowNumber);

//       const departmentName =
//         row.getCell(1).value?.toString().trim();

//        const month =
//         row.getCell(2).value?.toString().trim();

//       const totalIssues =
//         Number(row.getCell(3).value);

//       const resolvedIssues =
//         Number(row.getCell(4).value);

//       if (!departmentName) continue;

//       const department =
//         await this.departmentRepo.findOne({
//           where: {
//             name: departmentName,
//           },
//         });

//       if (!department) continue;

//       await this.issueRepo.save({
//         department_code:department.department_code,
//         report_month: Number(month),
//         report_year: now.getFullYear(),
//         total_issues: totalIssues,
//         resolved_issues: resolvedIssues,
//       });
//     }

//     return {
//       message: 'Tải file lên thành công',
//     };
//   }

async import5S(file: Express.Multer.File) {

  const queryRunner =this.dataSource.createQueryRunner();
  await queryRunner.connect();
  await queryRunner.startTransaction();

  try {

    const workbook =new ExcelJS.Workbook();
    await workbook.xlsx.load(file.buffer as any,);
    const evaluationSheet =workbook.getWorksheet(1);
    const issueSheet = workbook.getWorksheet(2);

    if (!evaluationSheet) {
      throw new Error('Không tìm thấy sheet đánh giá',);
    }

    if (!issueSheet) {
      throw new Error('Không tìm thấy sheet issue',);
    }

    const now = new Date();
    const errors: string[] = [];

    // VALIDATE SHEET 1

    for (
      let rowNumber = 2;
      rowNumber <= evaluationSheet.rowCount;
      rowNumber++
    ) {

      const row =evaluationSheet.getRow(rowNumber);
      const departmentName =row.getCell(1).value?.toString().trim();
      const month = row.getCell(2).value?.toString().trim();
      const criterion =row.getCell(3).value?.toString().trim();
      const result =row.getCell(4).value?.toString().trim();
      if (!departmentName) { continue; }

      // check tháng
      if ( !month || isNaN(Number(month)) ) {
        errors.push( `Sheet 1 - Dòng ${rowNumber}: Tháng không hợp lệ`, );
        continue;
      }
      // check khoa
      const department =
        await this.departmentRepo.findOne({
          where: {name: departmentName,},
        });

      if (!department) {
        errors.push( `Sheet 1 - Dòng ${rowNumber}: Không tìm thấy khoa "${departmentName}"`,);
        continue;
      }
      // check duplicate
      const existed =
        await this.evaluationRepo.findOne({
          where: {
            department_code:department.department_code,
            report_month: Number(month),
            report_year: now.getFullYear(),
            criterion_name: criterion,
          },
        });
      if (existed) {
        errors.push( `Sheet 1 - Dòng ${rowNumber}: Dữ liệu đã tồn tại`,);
      }
    }

    // VALIDATE SHEET 2
    for (
      let rowNumber = 2;
      rowNumber <= issueSheet.rowCount;
      rowNumber++
    ) {
      const row =issueSheet.getRow(rowNumber);
      const departmentName = row.getCell(1).value?.toString().trim();
      const month = row.getCell(2).value?.toString().trim();
      const totalIssues = Number( row.getCell(3).value,);
      const resolvedIssues = Number( row.getCell(4).value,);
      if (!departmentName) { continue; }
      // check tháng
      if ( !month || isNaN(Number(month))) {
        errors.push( `Sheet 2 - Dòng ${rowNumber}: Tháng không hợp lệ`,);
        continue;
      }
      // check xem có phải số
      if ( isNaN(totalIssues) ||isNaN(resolvedIssues) ) { errors.push(`Sheet 2 - Dòng ${rowNumber}: Dữ liệu phải là số`,  );
        continue;
      }
      // check số âm
      if ( totalIssues < 0 || resolvedIssues < 0 ) {
        errors.push(`Sheet 2 - Dòng ${rowNumber}: Không được nhập số âm`, );
        continue;
      }
      // check resolved > total
      if (  resolvedIssues > totalIssues ) {
        errors.push(  `Sheet 2 - Dòng ${rowNumber}: Số khắc phục vượt quá tổng tồn tại`, );
        continue;
      }
      // check khoa
      const department =
        await this.departmentRepo.findOne({
          where: {name: departmentName,
          },
        });
      if (!department) {
        errors.push(  `Sheet 2 - Dòng ${rowNumber}: Không tìm thấy khoa "${departmentName}"`, );
        continue;
      }

      // check duplicate
      const existed =
        await this.issueRepo.findOne({
          where: {
            department_code:department.department_code,
            report_month: Number(month),
            report_year: now.getFullYear(),
          },
        });
      if (existed) {
        errors.push( `Sheet 2 - Dòng ${rowNumber}: Dữ liệu đã tồn tại`, );
      }
    }

    // NẾU CÓ LỖI
    if (errors.length > 0) {
      await queryRunner.rollbackTransaction();
      return {
        success: false,
        message: 'Import thất bại: \n' + errors.join('\n'),
        errors,
      };
    }

    // SAVE SHEET 1
    for (
      let rowNumber = 2;
      rowNumber <= evaluationSheet.rowCount;
      rowNumber++
    ) {
      const row = evaluationSheet.getRow(rowNumber);
      const departmentName =row.getCell(1).value?.toString().trim();
      const month = row.getCell(2).value?.toString().trim();
      const criterion =row.getCell(3).value?.toString().trim();
      const result =row.getCell(4).value?.toString().trim();
      if (!departmentName) { continue; }
      const department =
        await this.departmentRepo.findOne({
          where: {name: departmentName,
          },
        });
      if (!department) { continue; }
      await queryRunner.manager.save(
        FiveSEvaluation,
        {
          department_code:  department.department_code,
          report_month:  Number(month),
          report_year:now.getFullYear(),
          criterion_name: criterion,
          is_passed: result === 'Đạt',
        },
      );
    }

    // SAVE SHEET 2
    for (
      let rowNumber = 2;
      rowNumber <= issueSheet.rowCount;
      rowNumber++
    ) {
      const row = issueSheet.getRow(rowNumber);
      const departmentName =row.getCell(1).value?.toString().trim();
      const month = row.getCell(2).value?.toString().trim();
      const totalIssues = Number( row.getCell(3).value, );
      const resolvedIssues = Number( row.getCell(4).value, );
      if (!departmentName) { continue; }
      const department =
        await this.departmentRepo.findOne({
          where: {name: departmentName,
          },
        });
      if (!department) { continue;  }
      await queryRunner.manager.save(
        FiveSIssue,
        {
          department_code: department.department_code,
          report_month: Number(month),
          report_year: now.getFullYear(),
          total_issues:  totalIssues,
          resolved_issues:resolvedIssues,
        },
      );
    }
    // COMMIT
    await queryRunner.commitTransaction();
    return {
      success: true,
      message:'Tải file lên thành công',
    };
  } catch (error: any) {
    await queryRunner.rollbackTransaction();
    return {
      success: false,
      message: 'Import thất bại: ' + error.message,
      error: error.message,
    }; 
  } finally {
    await queryRunner.release();
  }
}

async update5S(
  file: Express.Multer.File,
) {
  const workbook =new ExcelJS.Workbook();

  await workbook.xlsx.load(file.buffer as any, );

  const evaluationSheet =workbook.getWorksheet(1);
  const issueSheet =workbook.getWorksheet(2);
  const oldEvaluations: FiveSEvaluation[] = [];
  const newEvaluations: FiveSEvaluation[] = [];
  const oldIssues: FiveSIssue[] = [];
  const newIssues: FiveSIssue[] = [];
  const now = new Date();

  // EVALUATIONS

  if (evaluationSheet) {
    for (
      let rowNumber = 2;
      rowNumber <=
      evaluationSheet.rowCount;
      rowNumber++
    ) {

      const row = evaluationSheet.getRow(rowNumber,);
      const departmentName = row.getCell(1).value?.toString().trim();
      const month =Number(row.getCell(2).value,);
      const criterion =row.getCell(3).value?.toString().trim();
      const result = row.getCell(4).value?.toString().trim();

      // bỏ qua dòng trống

      if (
        !departmentName ||!month ||!criterion ||!result
      ) {
        continue;
      }

      const department =
        await this.departmentRepo
          .findOne({
            where: {
              name: departmentName,
            },
          });

      if (!department) {
        continue;
      }

      const oldData =
        await this.evaluationRepo
          .findOne({
            where: {
              department_code:department.department_code,
              report_month:month,
              report_year: now.getFullYear(),
              criterion_name:criterion,
            },
          });

      if (!oldData) {
        continue;
      }

      oldEvaluations.push(  oldData,);
      newEvaluations.push({
        ...oldData,
        is_passed:result === 'Đạt',
      });
    }
  }

  // ISSUES

  if (issueSheet) {
    for (
      let rowNumber = 2;
      rowNumber <=
      issueSheet.rowCount;
      rowNumber++
    ) {

      const row =issueSheet.getRow(rowNumber,);
      const departmentName = row.getCell(1).value?.toString().trim();
      const month = Number( row.getCell(2).value,);
      const totalIssuesValue =row.getCell(3).value;
      const resolvedIssuesValue =row.getCell(4).value;

      // bỏ qua dòng trống

      if (  !departmentName || !month ) 
        { continue; }

      const department =
        await this.departmentRepo
          .findOne({
            where: { name: departmentName, },
          });

      if (!department) {continue; }

      const oldData =
        await this.issueRepo
          .findOne({
            where: {
              department_code: department.department_code,
              report_month: month,
              report_year: now.getFullYear(),
            },
          });

      if (!oldData) {continue;}
      oldIssues.push(oldData);

      newIssues.push({
        ...oldData,

        total_issues: totalIssuesValue !== null && totalIssuesValue !== undefined 
        ? Number( totalIssuesValue, ) : oldData.total_issues,

        resolved_issues:resolvedIssuesValue !== null &&resolvedIssuesValue !== undefined 
        ? Number(resolvedIssuesValue, ): oldData.resolved_issues,
      });
    }
  }

  // SAVE HISTORY

  const history =
    await this.importHistoryRepo
      .save({
        report_month: 1,
        report_year:now.getFullYear(),
        status: 'PENDING',
        import_type:'UPDATE',
        file_name: file.originalname,
        old_data_evaluations:JSON.stringify( oldEvaluations, ),
        raw_data_evaluations: JSON.stringify( newEvaluations, ),
        old_data_issues: JSON.stringify( oldIssues, ),
        raw_data_issues: JSON.stringify( newIssues, ),
      });

  return {
    message:'Tạo yêu cầu cập nhật thành công',
    history_id: history.id,
  };
}

async approve(id: number) {
  const history =await this.importHistoryRepo.findOne({where: { id },});

  if (!history) {
    throw new Error( 'Không tìm thấy request',);
  }

  const evaluations = JSON.parse( history.raw_data_evaluations, );
  const issues = JSON.parse(history.raw_data_issues,);

  // UPDATE EVALUATIONS
  for (const item of evaluations) {
    await this.evaluationRepo
      .update(
        {
          id: item.id,
        },
        {
          is_passed: item.is_passed,
        },
      );
  }

  // UPDATE ISSUES
  for (const item of issues) {
    await this.issueRepo
      .update(
        {
          id: item.id,
        },
        {
          total_issues: item.total_issues,
          resolved_issues: item.resolved_issues,
        },
      );
  }

  history.status ='APPROVED';
  history.approved_at =new Date();

  await this.importHistoryRepo.save(history);
  return {
    message:'Đã phê duyệt cập nhật',
  };
}

async getPending() {
  return this.importHistoryRepo
    .find({
      where: { status: 'PENDING', },
      order: { created_at: 'DESC', },
    });
  }

 async reject(id: number) {
    const history = await this.importHistoryRepo.findOne({ where: { id }, });
    if (!history) {
      throw new Error( 'Không tìm thấy yêu cầu', );
    }

    if ( history.status !== 'PENDING') {
      throw new Error('Yêu cầu này đã được xử lý', );
    }

    history.status = 'REJECTED';
    history.approved_at =new Date();

    await this.importHistoryRepo.save(
    history,
    );

    return { message: 'Đã từ chối yêu cầu',};
}

}