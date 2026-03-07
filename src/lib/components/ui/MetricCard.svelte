<script lang="ts">
	interface Props {
		label: string;
		value: string | number;
		trend?: number;
		format?: 'number' | 'percent' | 'time' | 'streak';
		icon?: 'progress' | 'streak' | 'time' | 'trophy' | 'book' | 'brain';
		accentColor?: string;
	}

	let {
		label,
		value,
		trend,
		format = 'number',
		icon = 'progress',
		accentColor
	}: Props = $props();

	let formattedValue = $derived(formatValue(value, format));
	let trendDirection = $derived(trend ? (trend > 0 ? 'up' : trend < 0 ? 'down' : 'flat') : null);

	function formatValue(val: string | number, fmt: string): string {
		if (typeof val === 'string') return val;
		switch (fmt) {
			case 'percent': return `${val}%`;
			case 'streak': return `${val} days`;
			default: return String(val);
		}
	}
</script>

<div class="metric-card" style={accentColor ? `--metric-accent: ${accentColor}` : ''}>
	<div class="metric-icon-wrapper">
		{#if icon === 'progress'}
			<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
				<path d="M22 12h-4l-3 9L9 3l-3 9H2" />
			</svg>
		{:else if icon === 'streak'}
			<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
				<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
			</svg>
		{:else if icon === 'time'}
			<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
				<circle cx="12" cy="12" r="10" />
				<polyline points="12 6 12 12 16 14" />
			</svg>
		{:else if icon === 'trophy'}
			<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
				<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
				<path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
				<path d="M4 22h16" />
				<path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
				<path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
				<path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
			</svg>
		{:else if icon === 'book'}
			<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
				<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
				<path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
			</svg>
		{:else if icon === 'brain'}
			<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
				<path d="M9 18h6" />
				<path d="M10 22h4" />
				<path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
			</svg>
		{/if}
	</div>
	<div class="metric-content">
		<span class="metric-value">{formattedValue}</span>
		<span class="metric-label">{label}</span>
	</div>
	{#if trendDirection}
		<div class="metric-trend" data-direction={trendDirection}>
			{#if trendDirection === 'up'}
				<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="18 15 12 9 6 15" /></svg>
			{:else if trendDirection === 'down'}
				<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9" /></svg>
			{/if}
			<span>{Math.abs(trend!)}%</span>
		</div>
	{/if}
</div>

<style>
	.metric-card {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: var(--space-5);
		background-color: var(--color-bg-secondary);
		border: var(--border-width) solid var(--color-border-primary);
		border-radius: var(--radius-xl);
		text-align: center;
		gap: var(--space-2);
		transition: all var(--duration-150) var(--ease-out);
	}

	.metric-card:hover {
		border-color: var(--metric-accent, var(--color-primary-400));
		box-shadow: var(--shadow-sm);
	}

	.metric-icon-wrapper {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 44px;
		height: 44px;
		border-radius: var(--radius-full);
		background-color: color-mix(in srgb, var(--metric-accent, var(--color-primary-500)) 12%, transparent);
		color: var(--metric-accent, var(--color-primary-500));
		margin-bottom: var(--space-1);
	}

	.metric-content {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.metric-value {
		font-size: var(--text-xl);
		font-weight: var(--font-bold);
		color: var(--color-text-primary);
		font-variant-numeric: tabular-nums;
	}

	.metric-label {
		font-size: var(--text-xs);
		color: var(--color-text-secondary);
	}

	.metric-trend {
		display: inline-flex;
		align-items: center;
		gap: 2px;
		font-size: var(--text-xs);
		font-weight: var(--font-medium);
		padding: 1px 6px;
		border-radius: var(--radius-full);
		font-variant-numeric: tabular-nums;
	}

	.metric-trend[data-direction='up'] {
		color: var(--color-success-600);
		background-color: color-mix(in srgb, var(--color-success-500) 12%, transparent);
	}

	.metric-trend[data-direction='down'] {
		color: var(--color-error-600);
		background-color: color-mix(in srgb, var(--color-error-500) 12%, transparent);
	}
</style>
