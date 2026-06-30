import { Entity, Column, PrimaryColumn } from "typeorm";

@Entity({ name: "ai_public_usage" })
export class AiPublicUsage {
  @PrimaryColumn({ type: "date" })
  date: string;

  @Column({ type: "int", default: 0 })
  count: number;
}
