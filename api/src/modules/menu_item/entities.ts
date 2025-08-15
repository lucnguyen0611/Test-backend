import { Entity, Column, JoinColumn, ManyToOne } from 'typeorm';
import {BaseEntity} from "@/modules/base/entities";
import {RestaurantEntity} from "@/modules/restaurant/entities";

@Entity('menu_item')
export class MenuItemEntity extends BaseEntity {
  @ManyToOne(() => RestaurantEntity)
  @JoinColumn({ name: 'restaurant_id' })
  restaurant_id: RestaurantEntity;

  @Column()
  name: string;

  @Column()
  description: string;

  @Column()
  price: number;

  @Column()
  image_url: string;
}

