import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsNumber, IsLatitude, IsLongitude } from 'class-validator';
import { RestaurantReqI } from '@/shares';

//payload / body
export class RestaurantReq implements RestaurantReqI {
  @ApiProperty({ example: 1 })
  @IsNumber()
  @IsNotEmpty()
  user_id: number;

  @ApiProperty({ example: 'Nhà hàng ngon số 1' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: '123 Đường ABC, Quận 1, TP.HCM' })
  @IsString()
  @IsNotEmpty()
  address: string;

  @ApiProperty({ example: 10.762622 })
  @IsLatitude()
  latitude: number;

  @ApiProperty({ example: 106.660172 })
  @IsLongitude()
  longitude: number;

  @ApiProperty({ example: 1 })
  @IsLongitude()
  distance_km: number;
}

