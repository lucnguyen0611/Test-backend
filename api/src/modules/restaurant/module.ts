import { Module } from '@nestjs/common';
import { RestaurantController } from './controllers';
import { RestaurantService } from "./services";
import { DataSource } from 'typeorm';
import {RestaurantServiceToken, DATA_SOURCE, UserServiceToken} from "@/shares";
import { RestaurantEntity } from "@/modules/restaurant/entities";
import {DatabaseModule} from "@/database/module";
import { UserModule } from "@/modules/user/module";

@Module({
  imports: [DatabaseModule, UserModule],
  controllers: [RestaurantController],
  providers: [
    {
      provide: 'RestaurantEntityRepository',
      useFactory: (dataSource: DataSource) => dataSource.getRepository(RestaurantEntity),
      inject: [DATA_SOURCE]
    },
    {
      provide: RestaurantServiceToken,
      useClass: RestaurantService
    }
  ],
  exports: [
    'RestaurantEntityRepository',
    RestaurantServiceToken
  ]
})
export class RestaurantModule {}
