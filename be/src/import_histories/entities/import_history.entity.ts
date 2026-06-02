import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('import_histories')
export class ImportHistory {

  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  report_month!: number;

  @Column()
  report_year!: number;

  @Column({
    default: 'PENDING',
  })
  status!:
    | 'PENDING'
    | 'APPROVED'
    | 'REJECTED';

  @Column()
  import_type!: string;

  @Column({
    nullable: true,
  })
  file_name?: string;

  @Column('nvarchar', {
    length: 'MAX',
    default: '[]',
  })
  old_data_evaluations!: string;

  @Column('nvarchar', {
    length: 'MAX',
    default: '[]',
  })
  old_data_issues!: string;

  @Column('nvarchar', {
    length: 'MAX',
    default: '[]',
  })
  raw_data_evaluations!: string;

  @Column('nvarchar', {
    length: 'MAX',
    default: '[]',
  })
  raw_data_issues!: string;

  @Column('nvarchar', {
    length: 'MAX',
    nullable: true,
  })
  note?: string;

  @Column({
    nullable: true,
  })
  approved_at?: Date;

  @CreateDateColumn()
  created_at?: Date;

  @UpdateDateColumn()
  updated_at?: Date;
}