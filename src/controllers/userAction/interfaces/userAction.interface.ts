import { UserAction } from "src/models/user-action.entity";

export type PayloadUserAction = Pick<UserAction, 'action_id' | 'points_earned' | 'user_id'>