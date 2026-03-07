<script lang="ts">
	import { pie, arc } from 'd3-shape';

	interface Segment {
		label: string;
		value: number;
		color: string;
	}

	interface Props {
		segments: Segment[];
		size?: number;
		centerLabel?: string;
		centerValue?: string;
	}

	let { segments, size = 200, centerLabel, centerValue }: Props = $props();

	const INNER_RATIO = 0.65;
	const PAD_ANGLE = 0.02;

	let outerRadius = $derived(size / 2);
	let innerRadius = $derived(outerRadius * INNER_RATIO);

	let pieGenerator = $derived(
		pie<Segment>()
			.value(d => d.value)
			.padAngle(PAD_ANGLE)
			.sort(null)
	);

	let arcGenerator = $derived(
		arc<any>()
			.innerRadius(innerRadius)
			.outerRadius(outerRadius)
			.cornerRadius(2)
	);

	let arcs = $derived(pieGenerator(segments.filter(s => s.value > 0)));

	let hoveredIndex = $state<number | null>(null);
</script>

<div class="donut-chart" style="width: {size}px; height: {size}px;">
	<svg viewBox="{-size/2} {-size/2} {size} {size}" width={size} height={size}>
		{#each arcs as arcData, i (arcData.data.label)}
			<path
				d={arcGenerator(arcData) || ''}
				fill={arcData.data.color}
				opacity={hoveredIndex === null || hoveredIndex === i ? 1 : 0.4}
				onmouseenter={() => hoveredIndex = i}
				onmouseleave={() => hoveredIndex = null}
				style="transition: opacity 150ms ease-out; cursor: default;"
			/>
		{/each}
	</svg>

	{#if centerLabel || centerValue}
		<div class="donut-center">
			{#if centerValue}
				<span class="center-value">{centerValue}</span>
			{/if}
			{#if centerLabel}
				<span class="center-label">{centerLabel}</span>
			{/if}
		</div>
	{/if}

	{#if hoveredIndex !== null && arcs[hoveredIndex]}
		<div class="donut-tooltip">
			<span class="tooltip-color" style="background-color: {arcs[hoveredIndex].data.color}"></span>
			<span class="tooltip-label">{arcs[hoveredIndex].data.label}</span>
			<span class="tooltip-value">{arcs[hoveredIndex].data.value}%</span>
		</div>
	{/if}
</div>

{#if segments.length > 0}
	<div class="donut-legend">
		{#each segments as segment (segment.label)}
			<div class="legend-item">
				<span class="legend-dot" style="background-color: {segment.color}"></span>
				<span class="legend-label">{segment.label}</span>
				<span class="legend-value">{segment.value}%</span>
			</div>
		{/each}
	</div>
{/if}

<style>
	.donut-chart {
		position: relative;
		display: inline-block;
	}

	.donut-center {
		position: absolute;
		inset: 0;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		pointer-events: none;
	}

	.center-value {
		font-size: var(--text-2xl);
		font-weight: var(--font-bold);
		color: var(--color-text-primary);
		font-variant-numeric: tabular-nums;
		line-height: 1;
	}

	.center-label {
		font-size: var(--text-xs);
		color: var(--color-text-secondary);
		margin-top: var(--space-1);
	}

	.donut-tooltip {
		position: absolute;
		bottom: -8px;
		left: 50%;
		transform: translateX(-50%);
		display: flex;
		align-items: center;
		gap: var(--space-2);
		padding: var(--space-1) var(--space-3);
		background-color: var(--color-bg-primary);
		border: var(--border-width) solid var(--color-border-primary);
		border-radius: var(--radius-md);
		font-size: var(--text-xs);
		white-space: nowrap;
		box-shadow: var(--shadow-md);
		pointer-events: none;
	}

	.tooltip-color {
		width: 8px;
		height: 8px;
		border-radius: var(--radius-full);
		flex-shrink: 0;
	}

	.tooltip-label {
		color: var(--color-text-secondary);
	}

	.tooltip-value {
		font-weight: var(--font-semibold);
		color: var(--color-text-primary);
		font-variant-numeric: tabular-nums;
	}

	.donut-legend {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-3);
		justify-content: center;
		margin-top: var(--space-4);
	}

	.legend-item {
		display: flex;
		align-items: center;
		gap: var(--space-1);
		font-size: var(--text-xs);
	}

	.legend-dot {
		width: 8px;
		height: 8px;
		border-radius: var(--radius-full);
		flex-shrink: 0;
	}

	.legend-label {
		color: var(--color-text-secondary);
	}

	.legend-value {
		font-weight: var(--font-medium);
		color: var(--color-text-primary);
		font-variant-numeric: tabular-nums;
	}
</style>
