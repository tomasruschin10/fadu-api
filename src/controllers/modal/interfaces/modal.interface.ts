import { Modal } from "src/models/modal.entity";

export type PayloadModal = Omit<Modal, 'id' | 'created_at' | 'updated_at' | 'image' | 'career'> & {
  image_id?: number;
  career_id?: number;
};