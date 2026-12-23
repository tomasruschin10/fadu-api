import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  Index,
} from "typeorm";

@Entity({ name: "newsletter_subscribers" })
@Index("uq_newsletter_email", ["email"], { unique: true })
@Index("idx_newsletter_source", ["source"])
export class NewsletterSubscriber {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "varchar", length: 255 })
  email: string;

  // "popup", "footer", "lead-magnet", etc. para medir qué convierte mejor.
  @Column({ type: "varchar", length: 40, default: "unknown" })
  source: string;

  // Path desde el que se suscribió (para entender qué contenido convierte).
  @Column({ type: "varchar", length: 255, nullable: true })
  path: string | null;

  @Column({ type: "boolean", default: true })
  active: boolean;

  @CreateDateColumn({ type: "timestamp" })
  created_at: Date;
}
