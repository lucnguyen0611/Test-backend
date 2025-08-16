import { Module } from '@nestjs/common';
import { MenuItemController } from './controllers';
import { MenuItemService } from "./services";
import { DataSource } from 'typeorm';
import {MenuItemServiceToken, DATA_SOURCE} from "@/shares";
import { MenuItemEntity } from "@/modules/menu_item/entities";
import {DatabaseModule} from "@/database/module";
import {RestaurantModule} from "@/modules/restaurant/module";

@Module({
  imports: [DatabaseModule, RestaurantModule],
  controllers: [MenuItemController],
  providers: [
    {
      provide: 'MenuItemEntityRepository',
      useFactory: (dataSource: DataSource) => dataSource.getRepository(MenuItemEntity),
      inject: [DATA_SOURCE]
    },
    {
      provide: MenuItemServiceToken,
      useClass: MenuItemService
    }
  ],
})
export class MenuItemModule {}
