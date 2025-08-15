import { Entity, Column, JoinColumn, ManyToOne } from 'typeorm';
import {BaseEntity} from "@/modules/base/entities";
import {UserEntity} from "@/modules/user/entities";

@Entity('restaurant')
export class RestaurantEntity extends BaseEntity {
  @ManyToOne(() => UserEntity)
  @JoinColumn({ name: 'user_id' })
  user_id: UserEntity;

  @Column()
  name: string;

  @Column()
  address: string;

  @Column()
  latitude: number;

  @Column()
  longitude: number;

  @Column()
  distance_km: number;
}

