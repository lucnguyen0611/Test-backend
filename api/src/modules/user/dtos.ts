import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsEmail,
  ValidateIf,
  IsEnum
} from 'class-validator';
import { UserReqI } from '@/shares';
import {UserRole} from "@/shares";

//payload / body
export class UserReq implements UserReqI {
  @ApiProperty({
    example: 'test name',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    example: 'test@gmail.com',
  })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({
    example: '12345678',
  })
  @IsString()
  @IsNotEmpty()
  password: string;

  @ApiProperty({
    example: '012345678',
  })
  @IsString()
  @IsNotEmpty()
  phone: number;

  @ApiProperty({
    example: UserRole.BUYER,
    enum: UserRole,
  })
  @IsEnum(UserRole)
  @IsNotEmpty()
  role: UserRole;
}