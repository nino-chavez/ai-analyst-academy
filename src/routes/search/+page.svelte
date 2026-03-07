<script lang="ts">
	import { page } from '$app/stores';
	import { browser } from '$app/environment';
	import { searchContent, type SearchResult } from '$lib/content/loader';

	let query = $derived($page.url.searchParams.get('q') || '');
	let activeFilter = $state<'all' | 'module' | 'lab' | 'concept'>('all');
	let allResults = $state<SearchResult[]>([]);
	let loading = $state(true);

	$effect(() => {
		if (browser && query) {
			loading = true;
			searchContent(query, 100).then((results) => {
				allResults = results;
				loading = false;
			}).catch(() => {
				allResults = [];
				loading = false;
			});
		} else if (!query) {
			allResults = [];
			loading = false;
		}
	});

	let filteredResults = $derived(
		activeFilter === 'all'
			? allResults
			: allResults.filter(r => r.type === activeFilter)
	);

	let resultCounts = $derived({
		all: allResults.length,
		module: allResults.filter(r => r.type === 'module').length,
		lab: allResults.filter(r => r.type === 'lab').length,
		concept: allResults.filter(r => r.type === 'concept').length,
	});

	function highlightQuery(text: string, q: string): string {
		if (!q) return text;
		const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
		return text.replace(new RegExp(`(${escaped})`, 'gi'), '<mark>$1</mark>');
	}
</script>

<svelte:head>
	<title>Search: {query} | AI Analyst Academy</title>
</svelte:head>

<div class="search-page">
	<header class="search-header">
		<h1 class="search-title">
			{#if query}
				Results for "{query}"
			{:else}
				Search
			{/if}
		</h1>
		{#if query}
			<p class="search-count">{allResults.length} result{allResults.length === 1 ? '' : 's'}</p>
		{/if}
	</header>

	{#if query}
		<div class="filter-tabs">
			<button class="filter-tab" class:active={activeFilter === 'all'} onclick={() => activeFilter = 'all'}>
				All ({resultCounts.all})
			</button>
			<button class="filter-tab" class:active={activeFilter === 'module'} onclick={() => activeFilter = 'module'}>
				Modules ({resultCounts.module})
			</button>
			<button class="filter-tab" class:active={activeFilter === 'lab'} onclick={() => activeFilter = 'lab'}>
				Labs ({resultCounts.lab})
			</button>
			<button class="filter-tab" class:active={activeFilter === 'concept'} onclick={() => activeFilter = 'concept'}>
				Concepts ({resultCounts.concept})
			</button>
		</div>

		{#if loading}
			<div class="search-loading">Searching...</div>
		{:else if filteredResults.length === 0}
			<div class="search-empty">
				<p>No results found for "{query}"</p>
				<p class="search-suggestion">Try different keywords or check your spelling.</p>
			</div>
		{:else}
			<div class="results-list">
				{#each filteredResults as result (result.href)}
					<a href={result.href} class="result-item">
						<div class="result-meta">
							{#if result.type}
								<span class="result-type">{result.type}</span>
							{/if}
							{#if result.phase}
								<span class="result-phase">Phase {result.phase}</span>
							{/if}
						</div>
						<h3 class="result-title">{@html highlightQuery(result.title, query)}</h3>
						{#if result.description}
							<p class="result-snippet">{@html highlightQuery(result.description.slice(0, 150), query)}...</p>
						{/if}
					</a>
				{/each}
			</div>
		{/if}
	{:else}
		<div class="search-empty">
			<p>Enter a search term to find modules, labs, and concepts.</p>
		</div>
	{/if}
</div>

<style>
	.search-page {
		max-width: var(--container-md);
		margin: 0 auto;
		padding: var(--space-6) var(--space-4);
	}

	.search-header {
		margin-bottom: var(--space-6);
	}

	.search-title {
		font-size: var(--text-2xl);
		font-weight: var(--font-bold);
		color: var(--color-text-primary);
		margin: 0 0 var(--space-2) 0;
	}

	.search-count {
		font-size: var(--text-sm);
		color: var(--color-text-secondary);
		margin: 0;
	}

	.filter-tabs {
		display: flex;
		gap: var(--space-2);
		margin-bottom: var(--space-6);
		flex-wrap: wrap;
	}

	.filter-tab {
		padding: var(--space-2) var(--space-4);
		font-size: var(--text-sm);
		font-weight: var(--font-medium);
		color: var(--color-text-secondary);
		background: var(--color-bg-secondary);
		border: var(--border-width) solid var(--color-border-primary);
		border-radius: var(--radius-lg);
		cursor: pointer;
		transition: all var(--duration-150) var(--ease-out);
	}

	.filter-tab:hover {
		color: var(--color-text-primary);
		border-color: var(--color-primary-400);
	}

	.filter-tab.active {
		color: white;
		background-color: var(--color-primary-600);
		border-color: var(--color-primary-600);
	}

	.results-list {
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
	}

	.result-item {
		display: block;
		padding: var(--space-4);
		background-color: var(--color-bg-secondary);
		border: var(--border-width) solid var(--color-border-primary);
		border-radius: var(--radius-lg);
		text-decoration: none;
		transition: all var(--duration-150) var(--ease-out);
	}

	.result-item:hover {
		border-color: var(--color-primary-400);
		box-shadow: var(--shadow-sm);
		text-decoration: none;
	}

	.result-meta {
		display: flex;
		gap: var(--space-2);
		margin-bottom: var(--space-2);
	}

	.result-type {
		font-size: var(--text-xs);
		font-weight: var(--font-semibold);
		text-transform: uppercase;
		letter-spacing: 0.05em;
		color: var(--color-primary-500);
	}

	.result-phase {
		font-size: var(--text-xs);
		color: var(--color-text-tertiary);
	}

	.result-title {
		font-size: var(--text-base);
		font-weight: var(--font-semibold);
		color: var(--color-text-primary);
		margin: 0 0 var(--space-1) 0;
	}

	.result-snippet {
		font-size: var(--text-sm);
		color: var(--color-text-secondary);
		margin: 0;
		line-height: var(--leading-relaxed);
	}

	.result-title :global(mark),
	.result-snippet :global(mark) {
		background-color: color-mix(in srgb, var(--color-warning-400) 30%, transparent);
		color: inherit;
		border-radius: 2px;
		padding: 0 2px;
	}

	.search-empty {
		text-align: center;
		padding: var(--space-10) var(--space-4);
		color: var(--color-text-secondary);
	}

	.search-suggestion {
		font-size: var(--text-sm);
		color: var(--color-text-tertiary);
	}

	.search-loading {
		text-align: center;
		padding: var(--space-8);
		color: var(--color-text-secondary);
	}
</style>
