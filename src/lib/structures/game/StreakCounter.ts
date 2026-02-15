import type { Snowflake } from 'discord.js';
import { Leaderboard } from '#game/Leaderboard';

export class StreakCounter extends Leaderboard {
	public incStreak(...keys: Snowflake[]) {
		for (const id of this.keys()) {
			if (!keys.includes(id)) {
				this.delete(id);
			}
		}

		for (const id of keys) {
			this.inc(id);
		}
	}
}
