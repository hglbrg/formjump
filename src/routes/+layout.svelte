<script lang="ts">
	import '@picocss/pico/css/pico.min.css';
	import '../theme.css';
	import FormJump from '../lib/FormJump.svelte';
	import AppHeader from '../lib/AppHeader.svelte';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<FormJump />
<AppHeader />
{@render children()}
