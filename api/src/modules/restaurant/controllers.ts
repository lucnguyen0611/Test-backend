import {
  Body,
  Controller, Delete,
  Get, Inject, Param,
  Post, Put,
} from "@nestjs/common";
import {RestaurantService} from "./services";
import {ApiHeader, ApiTags } from "@nestjs/swagger";
import {RestaurantReq} from "./dtos";
import {RestaurantResI, RestaurantServiceToken} from "@/shares";

@ApiTags('Restaurant')
@Controller('/restaurant')
export class RestaurantController {
  // dependency injection
  constructor(
    @Inject(RestaurantServiceToken)
    private RestaurantService: RestaurantService
  ) {}

  @Get()
  get() {
    return this.RestaurantService.find()
  }

  @Post()
  create(@Body() restaurant: RestaurantReq) {
    return this.RestaurantService.create(restaurant)
  }

  @Put('/:id')
  update(@Param('id') id: number, @Body() restaurant: RestaurantReq) {
    return this.RestaurantService.updateOne(id, restaurant)
  }

  @Delete('/:id')
  delete(@Param('id') id: number) {
    return this.RestaurantService.softDelete(id)
  }
}