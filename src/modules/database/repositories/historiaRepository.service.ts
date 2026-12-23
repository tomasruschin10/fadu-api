import { Injectable, Inject } from "@nestjs/common";
import { Repository } from "typeorm";
import { Historia } from "../../../models/historia.entity";

@Injectable()
export class HistoriaRepository {
  constructor(
    @Inject("HISTORIA_REPOSITORY")
    private repo: Repository<Historia>,
  ) {}

  async submit(data: {
    nombre: string;
    carrera: string;
    facultad: string | null;
    email: string;
    historia: string;
    publicar: boolean;
  }): Promise<Historia> {
    const row = this.repo.create({
      nombre: data.nombre.slice(0, 120),
      carrera: data.carrera.slice(0, 120),
      facultad: data.facultad ? data.facultad.slice(0, 160) : null,
      email: data.email.slice(0, 255),
      historia: data.historia.slice(0, 5000),
      publicar: !!data.publicar,
      published: false,
    });
    return this.repo.save(row);
  }

  async listPublished(limit = 50): Promise<Historia[]> {
    return this.repo.find({
      where: { published: true },
      order: { created_at: "DESC" },
      take: limit,
    });
  }

  async publish(id: number): Promise<void> {
    await this.repo.update({ id }, { published: true });
  }

  async unpublish(id: number): Promise<void> {
    await this.repo.update({ id }, { published: false });
  }

  async remove(id: number): Promise<void> {
    await this.repo.delete({ id });
  }

  async listAll(status: "pending" | "published" | "all" = "all"): Promise<Historia[]> {
    const where: Partial<Historia> = {};
    if (status === "pending") where.published = false;
    if (status === "published") where.published = true;
    return this.repo.find({
      where: Object.keys(where).length ? where : undefined,
      order: { created_at: "DESC" },
      take: 500,
    });
  }
}
