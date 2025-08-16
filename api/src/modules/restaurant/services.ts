import { Inject, Injectable, BadRequestException } from "@nestjs/common";
import { Repository } from 'typeorm';
import { RestaurantEntity } from "@/modules/restaurant/entities";
import { BaseService } from "@/modules/base/services";
import { RestaurantServiceI } from "@/shares";
import { UserEntity } from "@/modules/user/entities";

@Injectable()
export class RestaurantService extends BaseService<RestaurantEntity> implements RestaurantServiceI {
    constructor(
        @Inject('RestaurantEntityRepository')
        protected repository: Repository<RestaurantEntity>,

        @Inject('UserEntityRepository')
        private userRepository: Repository<UserEntity>
    ) {
        super(repository);
    }

    async create(data) {
        const user = await this.userRepository.findOne({
            where: { id: data.user_id }
        });

        if (!user) {
            throw new BadRequestException(`User with id ${data.user_id} does not exist`);
        }

        if (user.role !== 'restaurant_owner') {
            throw new BadRequestException(`User is not a restaurant owner`);
        }

        return super.create(data);
    }
}
