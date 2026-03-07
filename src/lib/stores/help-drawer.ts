import { writable } from 'svelte/store';
import { browser } from '$app/environment';

const STORAGE_KEY = 'academy-help-drawer-open';

function createHelpDrawerStore() {
	const initial = browser ? localStorage.getItem(STORAGE_KEY) === 'true' : false;
	const { subscribe, set, update } = writable(initial);

	return {
		subscribe,
		toggle: () => update(v => {
			const newVal = !v;
			if (browser) localStorage.setItem(STORAGE_KEY, String(newVal));
			return newVal;
		}),
		open: () => {
			set(true);
			if (browser) localStorage.setItem(STORAGE_KEY, 'true');
		},
		close: () => {
			set(false);
			if (browser) localStorage.setItem(STORAGE_KEY, 'false');
		}
	};
}

export const helpDrawerOpen = createHelpDrawerStore();
