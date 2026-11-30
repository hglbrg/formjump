<script lang="ts">
	import { onMount } from 'svelte';

	type JumpHint = {
		element: HTMLElement;
		letter: string;
		label: string;
		isPane: boolean;
		top: number;
		left: number;
		right: number;
	};

	const preferredKeys = 'fjdkghslarueitywoqpvmcnbxz';
	let active = $state(false);
	let hints = $state<JumpHint[]>([]);
	let viewportWidth = $state(0);
	let viewportHeight = $state(0);
	let aboveFold = $derived(hints.filter((hint) => hint.top < 0));
	let belowFold = $derived(hints.filter((hint) => hint.top >= viewportHeight));
	let previousFields = $derived(aboveFold.slice(-3));
	let nextFields = $derived(belowFold.slice(0, 3));

	function getTargets() {
		return Array.from(
			document.querySelectorAll<HTMLElement>(
				'input:not([type="hidden"]), select, textarea, [data-form-jump-pane]'
			)
		).filter((element) => {
			const style = getComputedStyle(element);
			return (
				!element.matches(':disabled') &&
				element.getAttribute('aria-hidden') !== 'true' &&
				style.display !== 'none' &&
				style.visibility !== 'hidden' &&
				element.getClientRects().length > 0
			);
		});
	}

	function getLabel(element: HTMLElement) {
		const label = (element as HTMLInputElement).labels?.[0];
		const text = label
			? Array.from(label.childNodes)
					.filter((node) => node.nodeType === Node.TEXT_NODE)
						.map((node) => node.textContent ?? '')
						.join(' ')
				: '';

		const labelledBy = (element.getAttribute('aria-labelledby') ?? '')
			.split(/\s+/)
			.map((id) => document.getElementById(id)?.textContent ?? '')
			.join(' ');

		return (
			text.replace(/\s*\((required|optional)\)/gi, '').replace(/\s+/g, ' ').trim() ||
			labelledBy.replace(/\s+/g, ' ').trim() ||
			element.getAttribute('aria-label') ||
			element.getAttribute('name') ||
			'Form field'
		);
	}

	function positionHints() {
		viewportWidth = window.innerWidth;
		viewportHeight = window.innerHeight;
		hints = hints
			.filter(({ element }) => element.isConnected && element.getClientRects().length > 0)
			.map(({ element, letter, label }) => {
				const bounds = element.getBoundingClientRect();
				return {
					element,
					letter,
					label,
					isPane: isPaneTarget(element),
					top: bounds.top,
					left: bounds.left,
					right: bounds.right
				};
			});
	}

	function openOverlay() {
		viewportWidth = window.innerWidth;
		viewportHeight = window.innerHeight;
		const targets = getTargets();
		hints = targets.map((element, index) => {
			const bounds = element.getBoundingClientRect();
			return {
				element,
				letter: preferredKeys[index % preferredKeys.length].toUpperCase(),
				label: getLabel(element),
				isPane: isPaneTarget(element),
				top: bounds.top,
				left: bounds.left,
				right: bounds.right
			};
		});
		active = hints.length > 0;
	}

	function jumpTo(hint: JumpHint) {
		active = false;
		if (hint.isPane && !hint.element.hasAttribute('tabindex')) {
			hint.element.tabIndex = -1;
		}
		const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
			? 'auto'
			: 'smooth';
		hint.element.scrollIntoView({ behavior, block: 'center', inline: 'nearest' });
		hint.element.focus({ preventScroll: true });
	}

	function isPaneTarget(element: HTMLElement) {
		return element.hasAttribute('data-form-jump-pane');
	}

	function isActivationKey(event: KeyboardEvent) {
		return (
			(event.key === 'Meta' && event.ctrlKey) ||
			(event.key === 'Control' && event.metaKey)
		);
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.repeat) return;

		if (isActivationKey(event)) {
			event.preventDefault();
			if (active) active = false;
			else openOverlay();
			return;
		}

		if (!active) return;
		if (event.key === 'Escape' || event.key === 'Tab') {
			if (event.key === 'Escape') event.preventDefault();
			active = false;
			return;
		}

		const letter = event.key.toLowerCase();
		if (!/^[a-z]$/.test(letter)) return;

		const match = hints.find((hint) => hint.letter.toLowerCase() === letter);
		if (match) {
			event.preventDefault();
			jumpTo(match);
		}
	}

	function handleClick() {
		if (active) active = false;
	}

	onMount(() => {
		window.addEventListener('keydown', handleKeydown, true);
		window.addEventListener('click', handleClick, true);
		window.addEventListener('resize', positionHints);
		window.addEventListener('scroll', positionHints, true);

		return () => {
			window.removeEventListener('keydown', handleKeydown, true);
			window.removeEventListener('click', handleClick, true);
			window.removeEventListener('resize', positionHints);
			window.removeEventListener('scroll', positionHints, true);
		};
	});
</script>

{#if active}
	<div class="form-jump-layer">
		<p class="form-jump-help" role="status" aria-live="polite">
			Press a displayed key to jump to a field or pane. Press Escape or Tab to close.
		</p>
		{#if previousFields.length > 0}
			<aside class="form-jump-fold-tray form-jump-fold-tray-top" aria-label="Targets above this view">
				<strong>Above</strong>
				<ul class="form-jump-fold-list">
					{#each previousFields as hint (hint.element)}
						<li><kbd>{hint.letter}</kbd> {hint.label}</li>
					{/each}
					{#if aboveFold.length > previousFields.length}
						<li>+{aboveFold.length - previousFields.length} more above</li>
					{/if}
				</ul>
			</aside>
		{/if}
		{#each hints as hint (hint.element)}
			{#if hint.top >= 0 && hint.top < viewportHeight && hint.left < viewportWidth && hint.right > 0}
			<span
				class="form-jump-hint"
				class:form-jump-hint-pane={hint.isPane}
				style:top={`${hint.top}px`}
				style:left={`${hint.left}px`}
				aria-hidden="true"
			>
				{hint.letter}
			</span>
			{/if}
		{/each}
		{#if nextFields.length > 0}
			<aside class="form-jump-fold-tray form-jump-fold-tray-bottom" aria-label="Targets below this view">
				<strong>Below</strong>
				<ul class="form-jump-fold-list">
					{#each nextFields as hint (hint.element)}
						<li><kbd>{hint.letter}</kbd> {hint.label}</li>
					{/each}
					{#if belowFold.length > nextFields.length}
						<li>+{belowFold.length - nextFields.length} more below</li>
					{/if}
				</ul>
			</aside>
		{/if}
	</div>
{/if}
