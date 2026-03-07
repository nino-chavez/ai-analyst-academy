<script lang="ts">
	interface DataPoint {
		label: string;
		value: number;
	}

	interface Props {
		data: DataPoint[];
		height?: number;
		accentColor?: string;
	}

	let { data, height = 120, accentColor = 'var(--color-primary-500)' }: Props = $props();

	let maxValue = $derived(Math.max(...data.map(d => d.value), 1));
	let hoveredIndex = $state<number | null>(null);
</script>

<div class="activity-chart">
	<div class="chart-bars" style="height: {height}px;">
		{#each data as point, i (point.label)}
			<div
				class="bar-column"
				onmouseenter={() => hoveredIndex = i}
				onmouseleave={() => hoveredIndex = null}
			>
				<div
					class="bar"
					style="
						height: {(point.value / maxValue) * 100}%;
						background-color: {accentColor};
						opacity: {hoveredIndex === null || hoveredIndex === i ? 1 : 0.4};
					"
				></div>
				{#if hoveredIndex === i}
					<div class="bar-tooltip">
						<span class="bar-tooltip-value">{point.value}</span>
						<span class="bar-tooltip-label">{point.label}</span>
					</div>
				{/if}
			</div>
		{/each}
	</div>
	<div class="chart-labels">
		{#each data as point (point.label)}
			<span class="chart-label">{point.label}</span>
		{/each}
	</div>
</div>

<style>
	.activity-chart {
		width: 100%;
	}

	.chart-bars {
		display: flex;
		align-items: flex-end;
		gap: var(--space-1);
		padding: 0 var(--space-1);
	}

	.bar-column {
		flex: 1;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: flex-end;
		height: 100%;
		position: relative;
		cursor: default;
	}

	.bar {
		width: 100%;
		max-width: 32px;
		min-height: 2px;
		border-radius: var(--radius-sm) var(--radius-sm) 0 0;
		transition: opacity var(--duration-150) var(--ease-out), height var(--duration-300) var(--ease-out);
	}

	.bar-tooltip {
		position: absolute;
		top: -40px;
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: var(--space-1) var(--space-2);
		background-color: var(--color-bg-primary);
		border: var(--border-width) solid var(--color-border-primary);
		border-radius: var(--radius-md);
		box-shadow: var(--shadow-md);
		white-space: nowrap;
		pointer-events: none;
		z-index: 10;
	}

	.bar-tooltip-value {
		font-size: var(--text-sm);
		font-weight: var(--font-bold);
		color: var(--color-text-primary);
		font-variant-numeric: tabular-nums;
	}

	.bar-tooltip-label {
		font-size: var(--text-xs);
		color: var(--color-text-tertiary);
	}

	.chart-labels {
		display: flex;
		gap: var(--space-1);
		padding: var(--space-2) var(--space-1) 0;
	}

	.chart-label {
		flex: 1;
		text-align: center;
		font-size: var(--text-xs);
		color: var(--color-text-tertiary);
	}
</style>
