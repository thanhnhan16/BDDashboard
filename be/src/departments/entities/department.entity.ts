import {
  Entity,
  Column,
  PrimaryColumn,
  CreateDateColumn,
} from 'typeorm';

@Entity('departments')
export class Department {
  @PrimaryColumn()
  department_code!: string;

  @Column()
  name!: string;

  @CreateDateColumn()
  created_at?: Date;
}