<script lang="ts">
	import { readingMode, type FontSize } from '$lib/stores/reading-mode';

	let state = $derived($readingMode);

	const fontSizes: { label: string; value: FontSize }[] = [
		{ label: 'S', value: 'small' },
		{ label: 'M', value: 'medium' },
		{ label: 'L', value: 'large' }
	];
</script>

{#if state.active}
	<div class="reading-bar">
		<div class="reading-controls">
			<span class="reading-label">Reading Mode</span>
			<div class="font-size-group">
				{#each fontSizes as fs (fs.value)}
					<button
						class="font-size-btn"
						class:active={state.fontSize === fs.value}
						onclick={() => readingMode.setFontSize(fs.value)}
						aria-label="Font size {fs.label}"
					>
						{fs.label}
					</button>
				{/each}
			</div>
		</div>
		<button class="reading-exit" onclick={() => readingMode.deactivate()}>
			Exit Reading Mode
		</button>
	</div>
{/if}

<style>
	.reading-bar {
		position: fixed;
		bottom: 0;
		left: 0;
		right: 0;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: var(--space-3) var(--space-4);
		background-color: var(--color-bg-secondary);
		border-top: var(--border-width) solid var(--color-border-primary);
		z-index: 500;
		box-shadow: var(--shadow-lg);
	}

	.reading-controls {
		display: flex;
		align-items: center;
		gap: var(--space-3);
	}

	.reading-label {
		font-size: var(--text-xs);
		font-weight: var(--font-medium);
		color: var(--color-text-secondary);
	}

	.font-size-group {
		display: flex;
		border: var(--border-width) solid var(--color-border-primary);
		border-radius: var(--radius-md);
		overflow: hidden;
	}

	.font-size-btn {
		padding: var(--space-1) var(--space-3);
		font-size: var(--text-sm);
		font-weight: var(--font-medium);
		color: var(--color-text-secondary);
		background: transparent;
		border: none;
		border-right: var(--border-width) solid var(--color-border-primary);
		cursor: pointer;
		transition: all var(--duration-150) var(--ease-out);
	}

	.font-size-btn:last-child {
		border-right: none;
	}

	.font-size-btn.active {
		background-color: var(--color-primary-600);
		color: white;
	}

	.font-size-btn:hover:not(.active) {
		background-color: var(--color-bg-tertiary);
	}

	.reading-exit {
		padding: var(--space-2) var(--space-3);
		font-size: var(--text-xs);
		font-weight: var(--font-medium);
		color: var(--color-text-secondary);
		background: transparent;
		border: var(--border-width) solid var(--color-border-primary);
		border-radius: var(--radius-md);
		cursor: pointer;
		transition: all var(--duration-150) var(--ease-out);
	}

	.reading-exit:hover {
		color: var(--color-text-primary);
		border-color: var(--color-text-tertiary);
	}

	@media (min-width: 1024px) {
		.reading-bar {
			display: none;
		}
	}
</style>
