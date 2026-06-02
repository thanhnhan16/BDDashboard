import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';

import { Department } from '../../departments/entities/department.entity';

@Entity('five_s_evaluations')
export class FiveSEvaluation {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  department_code?: string;

  @Column()
  report_month!: number;

  @Column()
  report_year!: number;

  @Column()
  criterion_name!: string;

  @Column()
  is_passed!: boolean;

  @Column({
    insert: false,
    update: false,
  })
  passed_rate?: number;

  @Column({ nullable: true })
  note?: string;

  @ManyToOne(() => Department)
  @JoinColumn({
    name: 'department_code',
  })
  department!: Department;
}