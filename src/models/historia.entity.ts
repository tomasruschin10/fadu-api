import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  Index,
} from "typeorm";

@Entity({ name: "historias" })
@Index("idx_historias_published", ["published"])
@Index("idx_historias_created", ["created_at"])
export class Historia {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "varchar", length: 120 })
  nombre: string;

  @Column({ type: "varchar", length: 120 })
  carrera: string;

  @Column({ type: "varchar", length: 160, nullable: true })
  facultad: string | null;

  @Column({ type: "varchar", length: 255 })
  email: string;

  @Column({ type: "text" })
  historia: string;

  // true = el usuario autorizó publicación. false = solo recibida, no publicable.
  @Column({ type: "boolean", default: true })
  publicar: boolean;

  // true cuando Tomás la aprobó desde el panel admin. Por defecto falsa,
  // para que nunca aparezca en la web sin revisión.
  @Column({ type: "boolean", default: false })
  published: boolean;

  @CreateDateColumn({ type: "timestamp" })
  created_at: Date;
}
