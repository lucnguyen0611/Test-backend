import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsNumber, IsLatitude, IsLongitude } from 'class-validator';
import { MenuItemReqI } from '@/shares';

//payload / body
export class MenuItemReq implements MenuItemReqI {
  @ApiProperty({ example: 1 })
  @IsNumber()
  @IsNotEmpty()
  restaurant_id: number;

  @ApiProperty({ example: 'Nhà hàng ngon số 1' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'mo ta' })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ example: 100.000 })
  @IsLatitude()
  price: number;

  @ApiProperty({ example: 'http:...' })
  @IsLongitude()
  image_url: string;
}

