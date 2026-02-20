import { IsString, IsEmail, IsNumber, IsEnum, Max, Min } from 'class-validator';

export class UpdateUserDto {
  @IsString()
  fullName: string;

  @IsNumber()
  @Min(10)
  @Max(99)
  age: number;

  @IsEmail()
  email: string;

  @IsEnum(['front end', 'back end', 'designer'])
  role: string;
}
