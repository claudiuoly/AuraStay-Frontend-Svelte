<script lang="ts">
	import { resolve } from '$app/paths';
	import { Button } from '$lib/components/ui/button';
	import { Input } from '$lib/components/ui/input';
	import { Label } from '$lib/components/ui/label';

	interface Props {
		identifier: string;
		password: string;
		rememberMe: boolean;
		error: string;
		loading: boolean;
		showRegisteredMessage?: boolean;
		onSwitchToRegister: () => void;
		onSubmit: (e: Event) => void;
		/** Prefix for input ids (e.g. 'login' or 'mobile-login') */
		idPrefix?: string;
		/** Use compact layout (mobile) */
		compact?: boolean;
	}
	let {
		identifier = $bindable(),
		password = $bindable(),
		rememberMe = $bindable(),
		error,
		loading,
		showRegisteredMessage = false,
		onSwitchToRegister,
		onSubmit,
		idPrefix = 'login',
		compact = false
	}: Props = $props();

	const gapClass = $derived(compact ? 'gap-3' : 'gap-4');
	const inputGap = $derived(compact ? 'gap-1.5' : 'gap-2');
	const titleSize = $derived(compact ? 'text-xl' : 'text-2xl');
	const subtitleSize = $derived(compact ? 'mt-0.5' : 'mt-1');
	const formMt = $derived(compact ? 'mt-4' : 'mt-6');
</script>

<div class="w-full max-w-sm">
	<h2 class="text-center {titleSize} font-semibold tracking-tight">Bine ai revenit</h2>
	<p class="text-muted-foreground {subtitleSize} text-center text-sm">
		{compact ? 'Autentifică-te' : 'Autentifică-te în contul tău'}
	</p>
	<form onsubmit={onSubmit} class="{formMt} flex flex-col {gapClass}">
		{#if showRegisteredMessage}
			<div
				class="rounded-md border border-green-500/50 bg-green-500/10 px-3 py-2 text-sm text-green-700 dark:text-green-400"
				role="status"
			>
				{compact ? 'Cont creat. Autentifică-te.' : 'Cont creat. Autentifică-te cu datele tale.'}
			</div>
		{/if}
		{#if error}
			<div
				class="rounded-md border border-destructive/50 bg-destructive/10 px-3 py-2 text-sm text-destructive"
				role="alert"
			>
				{error}
			</div>
		{/if}
		<div class="grid {inputGap}">
			<Label for="{idPrefix}-identifier">Utilizator sau email</Label>
			<Input
				id="{idPrefix}-identifier"
				type="text"
				placeholder={compact ? 'nume sau email' : 'nume utilizator sau email'}
				bind:value={identifier}
				disabled={loading}
				autocomplete="username"
			/>
		</div>
		<div class="grid {inputGap}">
			<Label for="{idPrefix}-password">Parolă</Label>
			<Input
				id="{idPrefix}-password"
				type="password"
				placeholder="••••••••"
				bind:value={password}
				disabled={loading}
				autocomplete="current-password"
			/>
		</div>
		<div class="flex items-center gap-2">
			<input
				id="{idPrefix}-remember"
				type="checkbox"
				bind:checked={rememberMe}
				class="border-input h-4 w-4 cursor-pointer rounded accent-primary"
				disabled={loading}
			/>
			<Label for="{idPrefix}-remember" class="mt-0! cursor-pointer font-normal text-muted-foreground {compact ? 'text-sm' : ''}">
				Ține-mă minte
			</Label>
		</div>
		<Button type="submit" class="w-full cursor-pointer" disabled={loading}>
			{loading ? 'Se încarcă...' : 'Autentificare'}
		</Button>
		<div class="mt-2 flex w-full items-center justify-between">
			<a href={resolve('/landingpage')} class="cursor-pointer text-sm text-muted-foreground underline hover:text-foreground">
				Înapoi la pagina principală
			</a>
			<button
				type="button"
				class="cursor-pointer text-sm text-muted-foreground underline hover:text-foreground"
				onclick={onSwitchToRegister}
			>
				Nu ai cont? Înregistrează-te
			</button>
		</div>
	</form>
</div>
