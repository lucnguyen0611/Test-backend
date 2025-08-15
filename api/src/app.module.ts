import { Module } from '@nestjs/common';
// import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from '@/database/module';
import { UserModule } from '@/modules/user/module';
import { RestaurantModule } from '@/modules/restaurant/module';
import {MenuItemModule} from "@/modules/menu_item/module";
@Module({
  imports: [
    DatabaseModule,
    UserModule,
    RestaurantModule,
    MenuItemModule
  ],
  controllers: [],
  providers: [AppService],
})
export class AppModule {}