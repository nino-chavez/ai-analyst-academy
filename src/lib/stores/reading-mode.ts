import { writable } from 'svelte/store';
import { browser } from '$app/environment';

const STORAGE_KEY = 'academy-reading-mode';

export type FontSize = 'small' | 'medium' | 'large';

interface ReadingModeState {
	active: boolean;
	fontSize: FontSize;
}

function createReadingModeStore() {
	const initial: ReadingModeState = browser
		? JSON.parse(localStorage.getItem(STORAGE_KEY) || '{"active":false,"fontSize":"medium"}')
		: { active: false, fontSize: 'medium' as FontSize };

	const { subscribe, set, update } = writable<ReadingModeState>(initial);

	function persist(state: ReadingModeState) {
		if (browser) localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
	}

	return {
		subscribe,
		toggle: () => update(s => {
			const next = { ...s, active: !s.active };
			persist(next);
			return next;
		}),
		setFontSize: (size: FontSize) => update(s => {
			const next = { ...s, fontSize: size };
			persist(next);
			return next;
		}),
		deactivate: () => update(s => {
			const next = { ...s, active: false };
			persist(next);
			return next;
		})
	};
}

export const readingMode = createReadingModeStore();
