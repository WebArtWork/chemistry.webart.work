import { Rank } from '@wawjs/edu-practice';

/** A learner starts at 1000; questions are rated 1200, 1500 and 1800 by level. */
export const RANKS: Rank[] = [
	{ name: 'Beginner', nameUa: 'Новачок', from: 0 },
	{ name: 'Assistant', nameUa: 'Лаборант', from: 1100 },
	{ name: 'Experimenter', nameUa: 'Експериментатор', from: 1250 },
	{ name: 'Analyst', nameUa: 'Аналітик', from: 1450 },
	{ name: 'Researcher', nameUa: 'Дослідник', from: 1650 },
	{ name: 'Chemist', nameUa: 'Хімік', from: 1850 },
];
