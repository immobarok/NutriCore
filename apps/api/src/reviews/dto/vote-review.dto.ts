import { IsEnum, IsNotEmpty } from 'class-validator';

export enum VoteType {
  HELPFUL = 'HELPFUL',
  UNHELPFUL = 'UNHELPFUL',
}

export class VoteReviewDto {
  @IsEnum(VoteType)
  @IsNotEmpty()
  type: VoteType;
}
