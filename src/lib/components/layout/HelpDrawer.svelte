<script lang="ts">
	import { page } from '$app/stores';
	import { helpDrawerOpen } from '$lib/stores/help-drawer';
	import { getHelpForRoute } from '$lib/help-content';
	import { browser } from '$app/environment';

	let helpContent = $derived(getHelpForRoute($page.url.pathname));

	// Close on Escape
	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape' && $helpDrawerOpen) {
			helpDrawerOpen.close();
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} />

{#if $helpDrawerOpen && helpContent}
	<!-- Mobile backdrop -->
	<button
		class="help-backdrop"
		onclick={() => helpDrawerOpen.close()}
		aria-label="Close help panel"
		tabindex="-1"
	></button>

	<aside class="help-drawer" role="complementary" aria-label="Help panel">
		<div class="help-header">
			<div class="help-title-group">
				<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
					<circle cx="12" cy="12" r="10" />
					<path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
					<line x1="12" y1="17" x2="12.01" y2="17" />
				</svg>
				<h2 class="help-page-title">{helpContent.pageTitle}</h2>
			</div>
			<button class="help-close" onclick={() => helpDrawerOpen.close()} aria-label="Close help">
				<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
					<line x1="18" y1="6" x2="6" y2="18" />
					<line x1="6" y1="6" x2="18" y2="18" />
				</svg>
			</button>
		</div>

		<div class="help-sections">
			{#each helpContent.sections as section}
				<details class="help-section" open>
					<summary class="help-section-title">{section.title}</summary>
					<div class="help-section-body">
						{@html section.body}
					</div>
				</details>
			{/each}
		</div>

		<div class="help-footer">
			<span class="help-shortcut">Press <kbd>?</kbd> to toggle</span>
		</div>
	</aside>
{/if}

<style>
	.help-backdrop {
		display: none;
		position: fixed;
		inset: 0;
		background: rgba(0, 0, 0, 0.4);
		z-index: 299;
		border: none;
		cursor: default;
	}

	@media (max-width: 1023px) {
		.help-backdrop {
			display: block;
		}
	}

	.help-drawer {
		position: fixed;
		top: var(--header-height, 64px);
		right: 0;
		bottom: 0;
		width: 300px;
		background-color: var(--color-bg-secondary);
		border-left: var(--border-width) solid var(--color-border-primary);
		z-index: 300;
		display: flex;
		flex-direction: column;
		overflow-y: auto;
	}

	@media (max-width: 1023px) {
		.help-drawer {
			top: 0;
			width: 85%;
			max-width: 360px;
			border-left: none;
			box-shadow: var(--shadow-2xl);
		}
	}

	@media (min-width: 1024px) {
		.help-drawer {
			position: sticky;
			top: var(--header-height, 64px);
			height: calc(100vh - var(--header-height, 64px));
			flex-shrink: 0;
		}
	}

	.help-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: var(--space-4);
		border-bottom: var(--border-width) solid var(--color-border-primary);
	}

	.help-title-group {
		display: flex;
		align-items: center;
		gap: var(--space-2);
		color: var(--color-text-secondary);
	}

	.help-page-title {
		font-size: var(--text-sm);
		font-weight: var(--font-semibold);
		color: var(--color-text-primary);
		margin: 0;
	}

	.help-close {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 32px;
		height: 32px;
		border: none;
		background: transparent;
		color: var(--color-text-tertiary);
		border-radius: var(--radius-md);
		cursor: pointer;
		transition: all var(--duration-150) var(--ease-out);
	}

	.help-close:hover {
		background-color: var(--color-bg-tertiary);
		color: var(--color-text-primary);
	}

	.help-sections {
		flex: 1;
		padding: var(--space-3);
		display: flex;
		flex-direction: column;
		gap: var(--space-2);
	}

	.help-section {
		border: var(--border-width) solid var(--color-border-secondary);
		border-radius: var(--radius-lg);
		overflow: hidden;
	}

	.help-section-title {
		padding: var(--space-3) var(--space-4);
		font-size: var(--text-sm);
		font-weight: var(--font-medium);
		color: var(--color-text-primary);
		cursor: pointer;
		list-style: none;
		transition: background-color var(--duration-150) var(--ease-out);
	}

	.help-section-title::-webkit-details-marker {
		display: none;
	}

	.help-section-title:hover {
		background-color: var(--color-bg-tertiary);
	}

	.help-section[open] .help-section-title {
		border-bottom: var(--border-width) solid var(--color-border-secondary);
	}

	.help-section-body {
		padding: var(--space-3) var(--space-4);
		font-size: var(--text-xs);
		color: var(--color-text-secondary);
		line-height: var(--leading-relaxed);
	}

	.help-section-body :global(strong) {
		color: var(--color-text-primary);
		font-weight: var(--font-semibold);
	}

	.help-section-body :global(kbd) {
		display: inline-block;
		padding: 1px 5px;
		font-size: 0.85em;
		font-family: var(--font-mono);
		background-color: var(--color-bg-tertiary);
		border: var(--border-width) solid var(--color-border-primary);
		border-radius: var(--radius-sm);
	}

	.help-footer {
		padding: var(--space-3) var(--space-4);
		border-top: var(--border-width) solid var(--color-border-primary);
	}

	.help-shortcut {
		font-size: var(--text-xs);
		color: var(--color-text-tertiary);
	}

	.help-shortcut :global(kbd) {
		display: inline-block;
		padding: 1px 5px;
		font-size: 0.85em;
		font-family: var(--font-mono);
		background-color: var(--color-bg-tertiary);
		border: var(--border-width) solid var(--color-border-primary);
		border-radius: var(--radius-sm);
	}
</style>
