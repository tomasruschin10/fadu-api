import { ActionType } from "src/models/action-type.entity";

export type PayloadActionType = Pick<ActionType, 'action' | 'description' | 'name' | 'points' | 'type'>