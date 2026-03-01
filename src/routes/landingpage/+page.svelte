<script lang="ts">
	import { resolve } from '$app/paths';
	import { onMount } from 'svelte';
	import { animate, stagger } from 'motion';
	import SplitType from 'split-type';
	import { Button } from '$lib/components/ui/button';

	let loaderBg = $state<HTMLDivElement>();
	let loaderText = $state<HTMLSpanElement>();
	let heroTitle = $state<HTMLHeadingElement>();
	let bgImage = $state<HTMLImageElement>();
	let ctaWrap = $state<HTMLDivElement>();

	onMount(() => {
		if (!loaderBg || !loaderText || !heroTitle || !bgImage) return;

		const splitTitle = new SplitType(heroTitle, { types: 'lines' });
		const splitLoader = new SplitType(loaderText, { types: 'lines' });

		// Stare inițială: titlul hero și CTA ascunse (evită flash)
		splitTitle.lines.forEach((line) => {
			(line as HTMLElement).style.opacity = '0';
			(line as HTMLElement).style.transform = 'translateY(100px)';
		});
		if (ctaWrap) {
			ctaWrap.style.opacity = '0';
			ctaWrap.style.transform = 'translateY(24px)';
		}

		const sequence = [
			// Loader: text în
			[splitLoader.lines, { y: [100, 0], opacity: [0, 1] }, { duration: 0.6 }],
			// Loader: text afară
			[splitLoader.lines, { y: [0, -100], opacity: [1, 0] }, { duration: 0.6, delay: 0.5 }],
			// Loader: fundal în sus (pleacă)
			[
				loaderBg,
				{ y: ['0%', '-100%'] },
				{ duration: 0.8, ease: [0.77, 0, 0.175, 1], at: '-0.4' }
			],
			// Hero: imagine scale (paralel cu loader care pleacă)
			[bgImage, { scale: [1.15, 1] }, { duration: 2, at: '<' }],
			// Hero: titlu linie cu linie
			[
				splitTitle.lines,
				{ y: [100, 0], opacity: [0, 1] },
				{ duration: 0.8, delay: stagger(0.1), at: '-1.5' }
			],
			// CTA: butoane Client/Staff – fade-in de jos în sus
			...(ctaWrap
				? [[ctaWrap, { y: [24, 0], opacity: [0, 1] }, { duration: 0.6, at: '<' }]]
				: [])
		];

		animate(sequence);
	});
</script>

<svelte:head>
	<title>AuraStay — Liniștea începe aici</title>
	<!-- Preload hero images - type must match img to avoid "preloaded but not used" -->
	<link rel="preload" as="image" href="/landing/facade.jpg" type="image/jpeg" fetchpriority="high" />
	<link rel="preload" as="image" href="/landing/lobby.jpg" type="image/jpeg" fetchpriority="high" />
</svelte:head>

<!-- Loader: fațadă blurată + titlu AuraStay mare și vizibil -->
<div
	bind:this={loaderBg}
	class="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
	aria-hidden="true"
>
	<!-- Fundal: imagine fațadă cu blur (preloaded for instant display) -->
	<img
		src="/landing/facade.jpg"
		alt=""
		width="1920"
		height="1080"
		loading="eager"
		fetchpriority="high"
		class="absolute inset-0 h-full w-full object-cover"
		style="filter: blur(8px); transform: scale(1.08);"
		aria-hidden="true"
	/>
	<!-- Overlay ușor pentru lizibilitate -->
	<div class="absolute inset-0 bg-zinc-900/50" aria-hidden="true"></div>
	<span
		bind:this={loaderText}
		class="relative z-10 select-none text-5xl font-semibold tracking-tight text-white drop-shadow-[0_2px_20px_rgba(0,0,0,0.7)] md:text-6xl lg:text-7xl"
	>
		AuraStay
	</span>
</div>

<!-- Hero -->
<div class="relative h-screen w-full overflow-hidden bg-zinc-900">
	<img
		bind:this={bgImage}
		src="/landing/lobby.jpg"
		alt="Lobby AuraStay"
		width="1920"
		height="1080"
		loading="eager"
		fetchpriority="high"
		class="absolute inset-0 h-full w-full object-cover"
		style="transform: scale(1.15);"
	/>

	<div class="absolute inset-0 bg-black/30" aria-hidden="true"></div>

	<div class="relative z-10 flex h-full select-none flex-col items-center justify-center px-4 text-center">
		<h1
			bind:this={heroTitle}
			class="text-5xl font-serif font-bold text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)] md:text-7xl lg:text-8xl [text-shadow:0_2px_24px_rgba(0,0,0,0.5)]"
		>
			Bun venit la <br />
			<span
				class="font-extrabold text-[#a38a58] [text-shadow:0_2px_20px_rgba(0,0,0,0.7)]"
			>
				AuraStay
			</span>
		</h1>

		<!-- CTA: apare la final cu fade-in de jos în sus -->
		<div
			bind:this={ctaWrap}
			class="mt-12 flex flex-col items-center gap-6 text-center"
			aria-live="polite"
		>
			<p
				class="landing-body max-w-md text-sm font-semibold text-white drop-shadow-[0_1px_8px_rgba(0,0,0,0.6)] md:text-base"
			>
				Liniștea începe dincolo de recepție
			</p>
			<div class="flex justify-center">
				<Button
					variant="default"
					size="lg"
					href={resolve('/login')}
					class="min-w-[180px] border-0 bg-white font-semibold text-zinc-900 shadow-lg hover:bg-zinc-100"
				>
					Intră în cont
				</Button>
			</div>
		</div>
	</div>
</div>
