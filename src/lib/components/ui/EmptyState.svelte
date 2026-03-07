<script lang="ts">
	interface Props {
		title?: string;
		description?: string;
		icon?: 'box' | 'chart' | 'folder' | 'search' | 'rocket';
		ctaText?: string;
		ctaHref?: string;
		secondaryCtaText?: string;
		secondaryCtaHref?: string;
	}

	let {
		title = 'Nothing here yet',
		description = '',
		icon = 'box',
		ctaText,
		ctaHref,
		secondaryCtaText,
		secondaryCtaHref
	}: Props = $props();
</script>

<div class="empty-state">
	<div class="empty-icon">
		{#if icon === 'box'}
			<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
				<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
				<polyline points="3.27 6.96 12 12.01 20.73 6.96" />
				<line x1="12" y1="22.08" x2="12" y2="12" />
			</svg>
		{:else if icon === 'chart'}
			<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
				<line x1="18" y1="20" x2="18" y2="10" />
				<line x1="12" y1="20" x2="12" y2="4" />
				<line x1="6" y1="20" x2="6" y2="14" />
			</svg>
		{:else if icon === 'folder'}
			<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
				<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
			</svg>
		{:else if icon === 'search'}
			<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
				<circle cx="11" cy="11" r="8" />
				<line x1="21" y1="21" x2="16.65" y2="16.65" />
			</svg>
		{:else if icon === 'rocket'}
			<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
				<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
				<path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
				<path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
				<path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
			</svg>
		{/if}
	</div>
	<h3 class="empty-title">{title}</h3>
	{#if description}
		<p class="empty-description">{description}</p>
	{/if}
	{#if ctaText && ctaHref}
		<div class="empty-actions">
			<a href={ctaHref} class="empty-cta-primary">{ctaText}</a>
			{#if secondaryCtaText && secondaryCtaHref}
				<a href={secondaryCtaHref} class="empty-cta-secondary">{secondaryCtaText}</a>
			{/if}
		</div>
	{/if}
</div>

<style>
	.empty-state {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		text-align: center;
		padding: var(--space-10) var(--space-6);
	}

	.empty-icon {
		color: var(--color-text-muted, var(--color-text-tertiary));
		margin-bottom: var(--space-4);
		opacity: 0.6;
	}

	.empty-title {
		font-size: var(--text-lg);
		font-weight: var(--font-semibold);
		color: var(--color-text-primary);
		margin: 0 0 var(--space-2) 0;
	}

	.empty-description {
		font-size: var(--text-sm);
		color: var(--color-text-secondary);
		max-width: 32ch;
		margin: 0 0 var(--space-6) 0;
		line-height: var(--leading-relaxed);
	}

	.empty-actions {
		display: flex;
		align-items: center;
		gap: var(--space-3);
		flex-wrap: wrap;
		justify-content: center;
	}

	.empty-cta-primary {
		display: inline-flex;
		align-items: center;
		padding: var(--space-3) var(--space-5);
		font-size: var(--text-sm);
		font-weight: var(--font-medium);
		color: white;
		background-color: var(--color-primary-600);
		border-radius: var(--radius-lg);
		text-decoration: none;
		transition: background-color var(--duration-150) var(--ease-out);
	}

	.empty-cta-primary:hover {
		background-color: var(--color-primary-700);
	}

	.empty-cta-secondary {
		display: inline-flex;
		align-items: center;
		padding: var(--space-3) var(--space-5);
		font-size: var(--text-sm);
		font-weight: var(--font-medium);
		color: var(--color-text-secondary);
		background-color: var(--color-bg-secondary);
		border: var(--border-width) solid var(--color-border-primary);
		border-radius: var(--radius-lg);
		text-decoration: none;
		transition: all var(--duration-150) var(--ease-out);
	}

	.empty-cta-secondary:hover {
		background-color: var(--color-bg-tertiary);
		color: var(--color-text-primary);
	}
</style>
