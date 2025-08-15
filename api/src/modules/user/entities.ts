import { Entity, Column } from 'typeorm';
import {BaseEntity} from "@/modules/base/entities";

@Entity('user')
export class UserEntity extends BaseEntity {
  @Column()
  email: string;

  @Column()
  name: string;

  @Column()
  phone: number;

  @Column()
  password: string;

  @Column()
  role: string; // Hoặc Enum nếu muốn
}