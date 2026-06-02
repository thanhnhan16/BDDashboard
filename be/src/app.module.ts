import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DepartmentsModule } from './departments/departments.module';
import { ImportsModule } from './imports/imports.module';
import { FiveSEvaluationsModule } from './five_s_evaluations/five_s_evaluations.module';
import { FiveSIssuesModule } from './five_s_issues/five_s_issues.module';
import { ImportHistoriesModule } from './import_histories/import_histories.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    TypeOrmModule.forRoot({
      type: 'mssql',

      host: process.env.DB_HOST,

      port: parseInt(process.env.DB_PORT ?? '1433', 10),

      username: process.env.DB_USERNAME,

      password: process.env.DB_PASSWORD,

      database: process.env.DB_NAME,

      autoLoadEntities: true,

      synchronize: false,

      options: {
        encrypt: false,
        trustServerCertificate: true,
      },
    }),

    DepartmentsModule,

    ImportsModule,

    FiveSEvaluationsModule,

    FiveSIssuesModule,

    ImportHistoriesModule,
  ],

  controllers: [AppController],

  providers: [AppService],
})
export class AppModule {}