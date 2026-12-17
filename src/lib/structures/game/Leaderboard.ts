import { ordinal, pluralize } from '#utils/common';
import { Collection, type Snowflake } from 'discord.js';
import { userMention } from '@discordjs/builders';

export class Leaderboard extends Collection<Snowflake, number> {
	public get leader() {
		let leader: [Snowflake, number] | null = null;
		for (const [id, points] of this) {
			if (!leader || points > leader[1]) {
				leader = [id, points];
			}
		}

		return leader;
	}

	public inc(key: Snowflake, value = 1) {
		let existingEntry = this.get(key) ?? 0;
		this.set(key, (existingEntry += value));
		return existingEntry;
	}

	public compute() {
		const entries = [...this.sorted((a, b) => b - a).entries()].slice(0, 10);
		const display = entries
			.map(([id, points], idx) => `${ordinal(idx + 1)} Place • ${userMention(id)} • ${pluralize('point', points)}`)
			.join('\n');

		return display || "Nobody's on the leaderboard!";
	}
}
