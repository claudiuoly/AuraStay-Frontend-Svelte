<script lang="ts">
	import { resolve } from '$app/paths';
	import { Button } from '$lib/components/ui/button';
	import { Input } from '$lib/components/ui/input';
	import { Label } from '$lib/components/ui/label';
	import { MIN_PASSWORD_LENGTH } from '$lib/utils/auth-validation';

	interface Props {
		username: string;
		email: string;
		phone: string;
		password: string;
		error: string;
		loading: boolean;
		onSwitchToLogin: () => void;
		onSubmit: (e: Event) => void;
		/** Prefix for input ids (e.g. 'register' or 'mobile-register') */
		idPrefix?: string;
		/** Use compact layout (mobile) */
		compact?: boolean;
	}
	let {
		username = $bindable(),
		email = $bindable(),
		phone = $bindable(),
		password = $bindable(),
		error,
		loading,
		onSwitchToLogin,
		onSubmit,
		idPrefix = 'register',
		compact = false
	}: Props = $props();

	const gapClass = $derived(compact ? 'gap-3' : 'gap-4');
	const inputGap = $derived(compact ? 'gap-1.5' : 'gap-2');
	const titleSize = $derived(compact ? 'text-xl' : 'text-2xl');
	const subtitleSize = $derived(compact ? 'mt-0.5' : 'mt-1');
	const formMt = $derived(compact ? 'mt-4' : 'mt-6');
</script>

<div class="w-full max-w-sm">
	<h2 class="text-center {titleSize} font-semibold tracking-tight">Creează cont</h2>
	<p class="text-muted-foreground {subtitleSize} text-center text-sm">Alătură-te AuraStay</p>
	<form onsubmit={onSubmit} class="{formMt} flex flex-col {gapClass}">
		{#if error}
			<div
				class="rounded-md border border-destructive/50 bg-destructive/10 px-3 py-2 text-sm text-destructive"
				role="alert"
			>
				{error}
			</div>
		{/if}
		<div class="grid {inputGap}">
			<Label for="{idPrefix}-username">Nume utilizator</Label>
			<Input
				id="{idPrefix}-username"
				type="text"
				placeholder={compact ? 'nume' : 'nume utilizator'}
				bind:value={username}
				disabled={loading}
				autocomplete="username"
			/>
		</div>
		<div class="grid {inputGap}">
			<Label for="{idPrefix}-email">Email</Label>
			<Input
				id="{idPrefix}-email"
				type="email"
				placeholder="email@exemplu.ro"
				bind:value={email}
				disabled={loading}
				autocomplete="email"
			/>
		</div>
		<div class="grid {inputGap}">
			<Label for="{idPrefix}-phone">Telefon</Label>
			<Input
				id="{idPrefix}-phone"
				type="tel"
				placeholder="07xxxxxxxx"
				bind:value={phone}
				disabled={loading}
				autocomplete="tel"
			/>
		</div>
		<div class="grid {inputGap}">
			<Label for="{idPrefix}-password">Parolă (min. {MIN_PASSWORD_LENGTH})</Label>
			<Input
				id="{idPrefix}-password"
				type="password"
				placeholder="••••••••"
				bind:value={password}
				disabled={loading}
				autocomplete="new-password"
			/>
		</div>
		<Button type="submit" class="w-full cursor-pointer" disabled={loading}>
			{loading ? 'Se încarcă...' : 'Înregistrare'}
		</Button>
		<div class="mt-2 flex w-full items-center justify-between">
			<a href={resolve('/landingpage')} class="cursor-pointer text-sm text-muted-foreground underline hover:text-foreground">
				Înapoi la pagina principală
			</a>
			<button
				type="button"
				class="cursor-pointer text-sm text-muted-foreground underline hover:text-foreground"
				onclick={onSwitchToLogin}
			>
				Ai deja cont? Autentifică-te
			</button>
		</div>
	</form>
</div>
