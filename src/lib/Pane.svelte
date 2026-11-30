<script lang="ts">
	import type { Snippet } from 'svelte';

	type Props = {
		id: string;
		title: string;
		position: number;
		summary: string;
		visible?: boolean;
		class?: string;
		children: Snippet;
	};

	let {
		id,
		title,
		position,
		summary,
		visible = true,
		class: className = '',
		children
	}: Props = $props();
</script>

<article
	id={id}
	class="panel {className}"
	data-form-jump-pane
	data-pane-id={id}
	data-pane-title={title}
	data-pane-position={position}
	data-pane-summary={summary}
	data-pane-visible={visible ? 'true' : 'false'}
	hidden={!visible}
	tabindex="-1"
	aria-label={title}
	style:order={position}
>
	{@render children()}
</article>

<style>
	.panel {
		min-width: 0;
		margin: 0;
		padding: 0.9rem 1rem;
		border: 1px solid var(--line);
		border-radius: var(--sma-border-radius);
		background: white;
	}

	.panel:focus {
		outline: 2px solid var(--blue);
		outline-offset: 2px;
	}
</style>
