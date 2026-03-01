<script lang="ts">
	import { resolve } from '$app/paths';
</script>

<svelte:head>
	<title>În dezvoltare – AuraStay</title>
</svelte:head>

<div class="flex min-h-dvh flex-col items-center justify-center px-4">
	<h1 class="text-2xl font-semibold tracking-tight">Pagina este în lucru</h1>
	<p class="mt-2 text-center text-muted-foreground">
		Lucrăm momentan la această secțiune. Revino curând!
	</p>
	<a
		href={resolve('/landingpage')}
		class="mt-6 text-sm text-muted-foreground underline hover:text-foreground"
	>
		Înapoi la pagina principală
	</a>
</div>
