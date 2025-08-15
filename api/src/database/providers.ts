import { DataSource } from 'typeorm';
import { DATA_SOURCE } from '@/shares';
import { UserEntity } from '@/modules/user/entities';
import { RestaurantEntity } from '@/modules/restaurant/entities';
import {MenuItemEntity} from "@/modules/menu_item/entities";

export const databaseProviders = [
  {
    provide: DATA_SOURCE,
    useFactory: async () => {
      const dataSource = new DataSource({
        type: 'postgres',
        host: 'db',
        port: 5432,
        username: process.env.POSTGRES_USER,
        password: process.env.POSTGRES_PASSWORD,
        database: process.env.POSTGRES_DB,
        entities: [
          UserEntity,
          RestaurantEntity,
          MenuItemEntity
        ],
        synchronize: true,
      });

      return dataSource.initialize();
    },
  },
];