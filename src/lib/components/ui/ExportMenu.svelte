<script lang="ts">
	import { browser } from '$app/environment';

	interface Props {
		title?: string;
	}

	let { title = 'Export' }: Props = $props();
	let open = $state(false);
	let menuRef = $state<HTMLElement | null>(null);

	function handlePrint() {
		if (browser) window.print();
		open = false;
	}

	function handleClickOutside(event: MouseEvent) {
		if (menuRef && !menuRef.contains(event.target as Node)) {
			open = false;
		}
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape') open = false;
	}
</script>

<svelte:window onclick={handleClickOutside} onkeydown={handleKeydown} />

<div class="export-menu" bind:this={menuRef}>
	<button class="export-trigger" onclick={() => open = !open} aria-haspopup="true" aria-expanded={open}>
		<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
			<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
			<polyline points="7 10 12 15 17 10" />
			<line x1="12" y1="15" x2="12" y2="3" />
		</svg>
		{title}
	</button>

	{#if open}
		<div class="export-dropdown" role="menu">
			<button class="export-option" role="menuitem" onclick={handlePrint}>
				<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
					<polyline points="6 9 6 2 18 2 18 9" />
					<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
					<rect x="6" y="14" width="12" height="8" />
				</svg>
				Print / Save as PDF
			</button>
		</div>
	{/if}
</div>

<style>
	.export-menu {
		position: relative;
		display: inline-block;
	}

	.export-trigger {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		padding: var(--space-2) var(--space-3);
		font-size: var(--text-sm);
		font-weight: var(--font-medium);
		color: var(--color-text-secondary);
		background: var(--color-bg-secondary);
		border: var(--border-width) solid var(--color-border-primary);
		border-radius: var(--radius-md);
		cursor: pointer;
		transition: all var(--duration-150) var(--ease-out);
	}

	.export-trigger:hover {
		color: var(--color-text-primary);
		border-color: var(--color-primary-400);
	}

	.export-dropdown {
		position: absolute;
		top: calc(100% + var(--space-1));
		right: 0;
		min-width: 180px;
		background-color: var(--color-bg-primary);
		border: var(--border-width) solid var(--color-border-primary);
		border-radius: var(--radius-lg);
		box-shadow: var(--shadow-lg);
		z-index: 50;
		overflow: hidden;
	}

	.export-option {
		display: flex;
		align-items: center;
		gap: var(--space-2);
		width: 100%;
		padding: var(--space-3) var(--space-4);
		font-size: var(--text-sm);
		color: var(--color-text-primary);
		background: transparent;
		border: none;
		cursor: pointer;
		transition: background-color var(--duration-150) var(--ease-out);
	}

	.export-option:hover {
		background-color: var(--color-bg-tertiary);
	}
</style>
