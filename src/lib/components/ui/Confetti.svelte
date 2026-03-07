<script lang="ts">
	import { onMount } from 'svelte';

	interface Props {
		active?: boolean;
		duration?: number;
	}

	let { active = false, duration = 3000 }: Props = $props();
	let particles = $state<Array<{ id: number; x: number; delay: number; color: string; size: number; rotation: number }>>([]);
	let visible = $state(false);

	const colors = [
		'var(--color-primary-400)',
		'var(--color-success-400)',
		'var(--color-warning-400)',
		'var(--color-secondary-400)',
		'var(--color-info-400)',
		'var(--color-error-400)'
	];

	$effect(() => {
		if (active && !visible) {
			visible = true;
			particles = Array.from({ length: 30 }, (_, i) => ({
				id: i,
				x: Math.random() * 100,
				delay: Math.random() * 0.5,
				color: colors[Math.floor(Math.random() * colors.length)],
				size: 4 + Math.random() * 6,
				rotation: Math.random() * 360
			}));
			setTimeout(() => {
				visible = false;
				particles = [];
			}, duration);
		}
	});
</script>

{#if visible}
	<div class="confetti-container" aria-hidden="true">
		{#each particles as p (p.id)}
			<div
				class="confetti-particle"
				style="
					left: {p.x}%;
					animation-delay: {p.delay}s;
					background-color: {p.color};
					width: {p.size}px;
					height: {p.size}px;
					transform: rotate({p.rotation}deg);
				"
			></div>
		{/each}
	</div>
{/if}

<style>
	.confetti-container {
		position: fixed;
		inset: 0;
		pointer-events: none;
		z-index: 9999;
		overflow: hidden;
	}

	@keyframes confetti-fall {
		0% {
			transform: translateY(-20px) rotate(0deg);
			opacity: 1;
		}
		100% {
			transform: translateY(100vh) rotate(720deg);
			opacity: 0;
		}
	}

	.confetti-particle {
		position: absolute;
		top: -10px;
		border-radius: 2px;
		animation: confetti-fall 2.5s ease-in forwards;
	}

	@media (prefers-reduced-motion: reduce) {
		.confetti-particle {
			animation: none;
			display: none;
		}
	}
</style>
