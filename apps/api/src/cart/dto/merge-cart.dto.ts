import { IsNotEmpty, IsString } from 'class-validator';

export class MergeCartDto {
  @IsString()
  @IsNotEmpty({ message: 'guestSessionId is required' })
  guestSessionId: string;
}
