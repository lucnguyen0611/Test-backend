import {Inject, Injectable } from "@nestjs/common";
import { DataSource, Repository, SelectQueryBuilder } from 'typeorm';
import {RestaurantServiceI, DATA_SOURCE} from "@/shares";
import {RestaurantEntity} from "@/modules/restaurant/entities";
import {BaseService} from "@/modules/base/services";

@Injectable()
export class RestaurantService extends BaseService<RestaurantEntity> implements RestaurantServiceI {
  constructor(
      // @Inject(DATA_SOURCE)
      // private dataSource: DataSource
      @Inject('RestaurantEntityRepository')
      protected repository: Repository<RestaurantEntity>
  ) {
    super(repository)
  }
}