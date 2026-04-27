import { IsNotEmpty, IsOptional, IsString } from "class-validator";
import { Transform } from "class-transformer";

export class CreateItemDto {
  @IsString()
  @IsNotEmpty()
  @Transform(({ value }: { value: string }) => value.trim().toLowerCase())
  name!: string;

  @IsString()
  @IsNotEmpty()
  price!: string;

  @IsString()
  @IsOptional()
  @Transform(({ value }) => value?.trim())
  description!: string;
}
