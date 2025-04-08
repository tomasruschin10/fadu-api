import { Image } from "src/models/image.entity";

export type SimpleImage = Pick<Image, 'url'| 'name'>;