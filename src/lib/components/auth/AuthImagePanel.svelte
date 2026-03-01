<script lang="ts">
	interface Props {
		mode: 'login' | 'register';
		variant: 'desktop' | 'mobile';
	}
	let { mode, variant }: Props = $props();

	const loginBgUrl = '/auth/login.jpg';
	const registerBgUrl = '/auth/register.jpg';

	const isDesktop = $derived(variant === 'desktop');
</script>

{#if isDesktop}
	<div
		class="absolute inset-0 bg-cover bg-center bg-no-repeat"
		style="background-image: url('{mode === 'login' ? loginBgUrl : registerBgUrl}'), linear-gradient(135deg, {mode === 'login' ? '#2a2540 0%, #1a1525 100%' : '#1e3a4a 0%, #0f1f28 100%'});"
		role="img"
		aria-label={mode === 'login' ? 'Bine ai revenit la AuraStay' : 'Creează cont AuraStay'}
	></div>
	<div class="absolute inset-0 bg-black/40" aria-hidden="true"></div>
	<div class="absolute inset-0 flex select-none flex-col items-center justify-center px-8 text-center text-white">
		{#if mode === 'login'}
			<p class="text-3xl font-bold tracking-tight md:text-4xl">Liniștea începe dincolo de recepție</p>
			<p class="mt-3 text-base font-semibold opacity-95 md:text-lg">Cheia te așteaptă</p>
		{:else}
			<p class="text-3xl font-bold tracking-tight md:text-4xl">Există locuri care devin amintiri</p>
			<p class="mt-3 text-base font-semibold opacity-95 md:text-lg">Creează-ți prima rezervare</p>
		{/if}
	</div>
{:else}
	<div
		class="relative h-44 shrink-0 overflow-hidden bg-cover bg-center bg-no-repeat"
		style="background-image: url('{mode === 'login' ? loginBgUrl : registerBgUrl}'), linear-gradient(135deg, {mode === 'login' ? '#2a2540 0%, #1a1525 100%' : '#1e3a4a 0%, #0f1f28 100%'});"
	>
		<div class="absolute inset-0 bg-black/50"></div>
		<div class="absolute inset-0 flex select-none flex-col items-center justify-center px-4 text-center text-white">
			{#if mode === 'login'}
				<p class="text-2xl font-bold">Liniștea începe dincolo de recepție.</p>
				<p class="mt-2 text-base font-semibold opacity-95">Cheia te așteaptă</p>
			{:else}
				<p class="text-2xl font-bold">Există locuri care devin amintiri.</p>
				<p class="mt-2 text-base font-semibold opacity-95">Creează-ți prima rezervare.</p>
			{/if}
		</div>
	</div>
{/if}
