import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';

import { Department } from '../../departments/entities/department.entity';

@Entity('five_s_issues')
export class FiveSIssue {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  department_code?: string;

  @Column()
  report_month!: number;

  @Column()
  report_year!: number;

  @Column()
  total_issues!: number;

  @Column()
  resolved_issues!: number;

  @Column( {
    type: 'numeric',       
    precision: 5,         
    scale: 2,
    insert: false,
    update: false,
    transformer: {
    to: (value: number) => value,
    from: (value: string) => value ? parseFloat(value) : 0,
  }
})
  resolved_rate?: number;

  @Column({ nullable: true })
  note?: string;

  @ManyToOne(() => Department)
  @JoinColumn({
    name: 'department_code',
  })
  department!: Department;
}