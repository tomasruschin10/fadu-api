import { Injectable, Inject } from '@nestjs/common';
import { Repository } from 'typeorm';
import { UserBlock } from 'src/models/user-block.entity';

@Injectable()
export class UserBlockRepository {
  constructor(
    @Inject('USER_BLOCK_REPOSITORY')
    private readonly repo: Repository<UserBlock>,
  ) {}

  async block(blockerId: number, blockedId: number): Promise<void> {
    await this.repo
      .createQueryBuilder()
      .insert()
      .into(UserBlock)
      .values({ blocker_id: blockerId, blocked_id: blockedId })
      .orIgnore()
      .execute();
  }

  async unblock(blockerId: number, blockedId: number): Promise<void> {
    await this.repo.delete({ blocker_id: blockerId, blocked_id: blockedId } as any);
  }

  /**
   * Returns all user IDs that should be invisible to `userId` (bidirectional).
   * Includes users that `userId` has blocked AND users that have blocked `userId`.
   */
  async getMutuallyBlockedIds(userId: number): Promise<number[]> {
    const rows: { id: number }[] = await this.repo.manager.query(
      `SELECT blocked_id AS id FROM user_blocks WHERE blocker_id = ?
       UNION
       SELECT blocker_id AS id FROM user_blocks WHERE blocked_id = ?`,
      [userId, userId],
    );
    return rows.map((r) => Number(r.id));
  }

  async getBlocksCreatedBy(userId: number): Promise<{ blocked_id: number; created_at: Date }[]> {
    return this.repo.find({
      where: { blocker_id: userId } as any,
      select: ['blocked_id', 'created_at'],
      order: { created_at: 'DESC' } as any,
    });
  }

  async isBlockedBy(blockerId: number, blockedId: number): Promise<boolean> {
    const row = await this.repo.findOne({
      where: { blocker_id: blockerId, blocked_id: blockedId } as any,
    });
    return !!row;
  }
}
