import {
  Body,
  Controller, Delete,
  Get, Inject, Param,
  Post, Put,
} from "@nestjs/common";
import {MenuItemService} from "./services";
import {ApiHeader, ApiTags } from "@nestjs/swagger";
import {MenuItemReq} from "./dtos";
import {MenuItemResI, MenuItemServiceToken} from "@/shares";

@ApiTags('MenuItem')
@Controller('/menuItem')
export class MenuItemController {
  // dependency injection
  constructor(
    @Inject(MenuItemServiceToken)
    private MenuItemService: MenuItemService
  ) {}

  @Get()
  get() {
    return this.MenuItemService.find()
  }

  @Post()
  create(@Body() menuItem: MenuItemReq) {
    return this.MenuItemService.create(menuItem)
  }

  @Put('/:id')
  update(@Param('id') id: number, @Body() menuItem: MenuItemReq) {
    return this.MenuItemService.updateOne(id, menuItem)
  }

  @Delete('/:id')
  delete(@Param('id') id: number) {
    return this.MenuItemService.softDelete(id)
  }
}