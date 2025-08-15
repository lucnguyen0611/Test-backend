import {Inject, Injectable } from "@nestjs/common";
import { DataSource, Repository, SelectQueryBuilder } from 'typeorm';
import {MenuItemServiceI, DATA_SOURCE} from "@/shares";
import {MenuItemEntity} from "@/modules/menu_item/entities";
import {BaseService} from "@/modules/base/services";

@Injectable()
export class MenuItemService extends BaseService<MenuItemEntity> implements MenuItemServiceI {
  constructor(
      // @Inject(DATA_SOURCE)
      // private dataSource: DataSource
      @Inject('MenuItemEntityRepository')
      protected repository: Repository<MenuItemEntity>
  ) {
    super(repository)
  }
}