import { UserModalInteraction } from "src/models/user-modal-interaction.entity";

export type PayloadUserModalInteraction = Pick<UserModalInteraction, 'user_id' | 'modal_id'>;