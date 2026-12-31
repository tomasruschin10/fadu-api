import { Column, CreateDateColumn, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';

/** Opinión enviada sin cuenta. No se muestra en ningún lado hasta que un admin la aprueba. */
@Entity({ name: 'guest_opinions' })
@Index('idx_guest_opinions_status', ['status'])
export class GuestOpinion {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  subject_id: number;

  @Column({ type: 'varchar', length: 80 })
  professor: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'varchar', length: 40, nullable: true })
  source: string | null;

  @Column({ type: 'varchar', length: 10, default: 'pending' })
  status: 'pending' | 'approved' | 'rejected';

  /** Id en `opinions` una vez aprobada. */
  @Column({ type: 'int', nullable: true })
  opinion_id: number | null;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;
}
