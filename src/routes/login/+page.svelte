<script lang="ts">
	import { goto } from '$app/navigation';
	import { page } from '$app/stores';
	import * as auth from '$lib/api/auth';
	import { cn } from '$lib/utils';
	import { Button, buttonVariants } from '$lib/components/ui/button';
	import * as DropdownMenu from '$lib/components/ui/dropdown-menu';
	import { Input } from '$lib/components/ui/input';
	import { Label } from '$lib/components/ui/label';
	import SunIcon from '@lucide/svelte/icons/sun';
	import MoonIcon from '@lucide/svelte/icons/moon';
	import { resetMode, setMode } from 'mode-watcher';

	// mode: 'login' = login form on right, image panel on left. 'register' = register form on left, image panel slides to right
	let mode = $state<'login' | 'register'>('login');
	let loginIdentifier = $state('');
	let password = $state('');
	let username = $state('');
	let email = $state('');
	let phone = $state('');
	let registerPassword = $state('');
	let rememberMe = $state(true);
	let loginError = $state('');
	let registerError = $state('');
	let loginLoading = $state(false);
	let registerLoading = $state(false);

	const MIN_PASSWORD_LENGTH = 6;

	// Sync initial mode from URL (e.g. /login?mode=register)
	$effect(() => {
		const m = $page.url.searchParams.get('mode');
		if (m === 'register') mode = 'register';
	});

	function switchToRegister() {
		mode = 'register';
		registerError = '';
	}
	function switchToLogin() {
		mode = 'login';
		loginError = '';
	}

	async function handleLoginSubmit(e: Event) {
		e.preventDefault();
		loginError = '';
		if (!loginIdentifier.trim() || !password) {
			loginError = 'Introdu identificatorul (utilizator sau email) și parola.';
			return;
		}
		loginLoading = true;
		try {
			await auth.login(
			{ loginIdentifier: loginIdentifier.trim(), password },
			{ rememberMe }
		);
			await goto('/landingpage');
		} catch (err) {
			loginError = err instanceof Error ? err.message : 'Autentificare eșuată.';
		} finally {
			loginLoading = false;
		}
	}

	async function handleRegisterSubmit(e: Event) {
		e.preventDefault();
		registerError = '';
		if (!username.trim()) {
			registerError = 'Introdu numele de utilizator.';
			return;
		}
		if (!email.trim()) {
			registerError = 'Introdu adresa de email.';
			return;
		}
		if (!phone.trim()) {
			registerError = 'Introdu numărul de telefon.';
			return;
		}
		if (registerPassword.length < MIN_PASSWORD_LENGTH) {
			registerError = `Parola trebuie să aibă cel puțin ${MIN_PASSWORD_LENGTH} caractere.`;
			return;
		}
		registerLoading = true;
		try {
			await auth.register({
				username: username.trim(),
				email: email.trim(),
				phone: phone.trim(),
				password: registerPassword
			});
			await goto('/login?registered=1');
		} catch (err) {
			registerError = err instanceof Error ? err.message : 'Înregistrare eșuată.';
		} finally {
			registerLoading = false;
		}
	}

	// Image paths: add login.jpg / register.jpg in static/auth/ or use gradient fallback
	const loginBgUrl = '/auth/login.jpg';
	const registerBgUrl = '/auth/register.jpg';
</script>

<svelte:head>
	<title>{mode === 'login' ? 'Autentificare' : 'Înregistrare'} – AuraStay</title>
</svelte:head>

<div class="relative flex min-h-[100dvh] w-full overflow-hidden bg-background">
	<!-- Desktop: two fixed columns (register left, login right) + sliding image panel -->
	<div class="auth-grid relative hidden w-full flex-1 md:grid md:grid-cols-2">
		<!-- Left column: register form (visible when panel has slid right) -->
		<div
			class="auth-form-col flex flex-col items-center justify-center px-6 py-10 md:px-12"
			aria-hidden={mode === 'login'}
		>
			<div class="w-full max-w-sm">
				<h2 class="text-2xl font-semibold tracking-tight">Creează cont</h2>
				<p class="text-muted-foreground mt-1 text-sm">Alătură-te AuraStay</p>
				<form onsubmit={handleRegisterSubmit} class="mt-6 flex flex-col gap-4">
					{#if registerError}
						<div
							class="rounded-md border border-destructive/50 bg-destructive/10 px-3 py-2 text-sm text-destructive"
							role="alert"
						>
							{registerError}
						</div>
					{/if}
					<div class="grid gap-2">
						<Label for="register-username">Nume utilizator</Label>
						<Input
							id="register-username"
							type="text"
							placeholder="nume utilizator"
							bind:value={username}
							disabled={registerLoading}
							autocomplete="username"
						/>
					</div>
					<div class="grid gap-2">
						<Label for="register-email">Email</Label>
						<Input
							id="register-email"
							type="email"
							placeholder="email@exemplu.ro"
							bind:value={email}
							disabled={registerLoading}
							autocomplete="email"
						/>
					</div>
					<div class="grid gap-2">
						<Label for="register-phone">Telefon</Label>
						<Input
							id="register-phone"
							type="tel"
							placeholder="07xxxxxxxx"
							bind:value={phone}
							disabled={registerLoading}
							autocomplete="tel"
						/>
					</div>
					<div class="grid gap-2">
						<Label for="register-password">Parolă (min. {MIN_PASSWORD_LENGTH})</Label>
						<Input
							id="register-password"
							type="password"
							placeholder="••••••••"
							bind:value={registerPassword}
							disabled={registerLoading}
							autocomplete="new-password"
						/>
					</div>
					<Button type="submit" class="w-full" disabled={registerLoading}>
						{registerLoading ? 'Se încarcă...' : 'Înregistrare'}
					</Button>
					<button
						type="button"
						class="text-muted-foreground text-center text-sm underline hover:text-foreground"
						onclick={switchToLogin}
					>
						Ai deja cont? Autentifică-te
					</button>
					<a href="/landingpage" class="text-muted-foreground mt-4 block text-center text-sm underline hover:text-foreground">
						Înapoi la pagina principală
					</a>
				</form>
			</div>
		</div>

		<!-- Right column: login form (visible when panel is on left) -->
		<div
			class="auth-form-col flex flex-col items-center justify-center px-6 py-10 md:px-12"
			aria-hidden={mode === 'register'}
		>
			<div class="w-full max-w-sm">
				<h2 class="text-2xl font-semibold tracking-tight">Bine ai revenit</h2>
				<p class="text-muted-foreground mt-1 text-sm">Autentifică-te în contul tău</p>
				<form onsubmit={handleLoginSubmit} class="mt-6 flex flex-col gap-4">
					{#if $page.url.searchParams.get('registered') === '1'}
						<div
							class="rounded-md border border-green-500/50 bg-green-500/10 px-3 py-2 text-sm text-green-700 dark:text-green-400"
							role="status"
						>
							Cont creat. Autentifică-te cu datele tale.
						</div>
					{/if}
					{#if loginError}
						<div
							class="rounded-md border border-destructive/50 bg-destructive/10 px-3 py-2 text-sm text-destructive"
							role="alert"
						>
							{loginError}
						</div>
					{/if}
					<div class="grid gap-2">
						<Label for="login-identifier">Utilizator sau email</Label>
						<Input
							id="login-identifier"
							type="text"
							placeholder="nume utilizator sau email"
							bind:value={loginIdentifier}
							disabled={loginLoading}
							autocomplete="username"
						/>
					</div>
					<div class="grid gap-2">
						<Label for="login-password">Parolă</Label>
						<Input
							id="login-password"
							type="password"
							placeholder="••••••••"
							bind:value={password}
							disabled={loginLoading}
							autocomplete="current-password"
						/>
					</div>
					<div class="flex items-center gap-2">
						<input
							id="login-remember"
							type="checkbox"
							bind:checked={rememberMe}
							class="border-input h-4 w-4 rounded accent-primary"
							disabled={loginLoading}
						/>
						<Label for="login-remember" class="!mt-0 cursor-pointer font-normal text-muted-foreground">
							Ține-mă minte
						</Label>
					</div>
					<Button type="submit" class="w-full" disabled={loginLoading}>
						{loginLoading ? 'Se încarcă...' : 'Autentificare'}
					</Button>
					<button
						type="button"
						class="text-muted-foreground text-center text-sm underline hover:text-foreground"
						onclick={switchToRegister}
					>
						Nu ai cont? Înregistrează-te
					</button>
					<a href="/landingpage" class="text-muted-foreground mt-4 block text-center text-sm underline hover:text-foreground">
						Înapoi la pagina principală
					</a>
				</form>
			</div>
		</div>

		<!-- Un singur panou glisant: la login e în stânga, la register glisează în dreapta -->
		<div
			class="auth-slide-panel absolute inset-y-0 left-0 z-10 w-1/2 overflow-hidden transition-transform duration-500 ease-in-out"
			style="transform: {mode === 'login' ? 'translateX(0)' : 'translateX(100%)'};"
		>
			{#if mode === 'login'}
				<div
					class="absolute inset-0 bg-cover bg-center bg-no-repeat"
					style="background-image: url('{loginBgUrl}'), linear-gradient(135deg, #2a2540 0%, #1a1525 100%);"
					role="img"
					aria-label="Bine ai revenit la AuraStay"
				></div>
			{:else}
				<div
					class="absolute inset-0 bg-cover bg-center bg-no-repeat"
					style="background-image: url('{registerBgUrl}'), linear-gradient(135deg, #1e3a4a 0%, #0f1f28 100%);"
					role="img"
					aria-label="Creează cont AuraStay"
				></div>
			{/if}
			<div class="absolute inset-0 bg-black/40" aria-hidden="true"></div>
			<div class="absolute inset-0 flex flex-col items-center justify-center px-8 text-center text-white">
				{#if mode === 'login'}
					<p class="text-3xl font-bold tracking-tight md:text-4xl">Liniștea începe dincolo de recepție.</p>
					<p class="mt-3 text-base font-semibold opacity-95 md:text-lg">Cheia te așteaptă.</p>
				{:else}
					<p class="text-3xl font-bold tracking-tight md:text-4xl">Există locuri care devin amintiri.</p>
					<p class="mt-3 text-base font-semibold opacity-95 md:text-lg">Creează-ți prima rezervare.</p>
				{/if}
			</div>
		</div>

		<!-- Theme toggle: fixed top-right, above slide panel -->
		<div class="absolute right-4 top-4 z-20 md:right-6 md:top-6">
			<DropdownMenu.Root>
				<DropdownMenu.Trigger
					class={cn(buttonVariants({ variant: 'outline', size: 'icon' }), 'relative border-border bg-background/90 text-foreground shadow-sm backdrop-blur hover:bg-muted dark:border-white/30 dark:bg-white/10 dark:text-white dark:hover:bg-white/20')}
				>
					<SunIcon
						class="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 !transition-all dark:scale-0 dark:-rotate-90"
					/>
					<MoonIcon
						class="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 !transition-all dark:scale-100 dark:rotate-0"
					/>
					<span class="sr-only">Toggle theme</span>
				</DropdownMenu.Trigger>
				<DropdownMenu.Content align="end">
					<DropdownMenu.Item onclick={() => setMode('light')}>Light</DropdownMenu.Item>
					<DropdownMenu.Item onclick={() => setMode('dark')}>Dark</DropdownMenu.Item>
					<DropdownMenu.Item onclick={() => resetMode()}>System</DropdownMenu.Item>
				</DropdownMenu.Content>
			</DropdownMenu.Root>
		</div>
	</div>

	<!-- Mobile: stacked layout – image strip + single form (login or register) -->
	<div class="auth-mobile flex w-full flex-col md:hidden">
		<!-- Top: image for current mode -->
		<div
			class="relative h-44 shrink-0 overflow-hidden bg-cover bg-center bg-no-repeat"
			style="background-image: url('{mode === 'login' ? loginBgUrl : registerBgUrl}'), linear-gradient(135deg, #2a2540 0%, #1a1525 100%);"
		>
			<div class="absolute inset-0 bg-black/50"></div>
			<div class="absolute inset-0 flex flex-col items-center justify-center px-4 text-center text-white">
				{#if mode === 'login'}
					<p class="text-2xl font-bold">Liniștea începe dincolo de recepție.</p>
					<p class="mt-2 text-base font-semibold opacity-95">Cheia te așteaptă.</p>
				{:else}
					<p class="text-2xl font-bold">Există locuri care devin amintiri.</p>
					<p class="mt-2 text-base font-semibold opacity-95">Creează-ți prima rezervare.</p>
				{/if}
			</div>
		</div>

		<!-- Form area with toggle -->
		<div class="flex flex-1 flex-col overflow-auto px-4 py-6">
			<div class="mx-auto w-full max-w-sm">
				{#if mode === 'login'}
					<h2 class="text-xl font-semibold">Bine ai revenit</h2>
					<p class="text-muted-foreground mt-0.5 text-sm">Autentifică-te</p>
					<form onsubmit={handleLoginSubmit} class="mt-4 flex flex-col gap-3">
						{#if $page.url.searchParams.get('registered') === '1'}
							<div
								class="rounded-md border border-green-500/50 bg-green-500/10 px-3 py-2 text-sm text-green-700 dark:text-green-400"
								role="status"
							>
								Cont creat. Autentifică-te.
							</div>
						{/if}
						{#if loginError}
							<div class="rounded-md border border-destructive/50 bg-destructive/10 px-3 py-2 text-sm text-destructive" role="alert">
								{loginError}
							</div>
						{/if}
						<div class="grid gap-1.5">
							<Label for="mobile-login-identifier">Utilizator sau email</Label>
							<Input
								id="mobile-login-identifier"
								type="text"
								placeholder="nume sau email"
								bind:value={loginIdentifier}
								disabled={loginLoading}
								autocomplete="username"
							/>
						</div>
						<div class="grid gap-1.5">
							<Label for="mobile-login-password">Parolă</Label>
							<Input
								id="mobile-login-password"
								type="password"
								placeholder="••••••••"
								bind:value={password}
								disabled={loginLoading}
								autocomplete="current-password"
							/>
						</div>
						<div class="flex items-center gap-2">
							<input
								id="mobile-login-remember"
								type="checkbox"
								bind:checked={rememberMe}
								class="border-input h-4 w-4 rounded accent-primary"
								disabled={loginLoading}
							/>
							<Label for="mobile-login-remember" class="!mt-0 cursor-pointer font-normal text-muted-foreground text-sm">
								Ține-mă minte
							</Label>
						</div>
						<Button type="submit" class="w-full" disabled={loginLoading}>
							{loginLoading ? 'Se încarcă...' : 'Autentificare'}
						</Button>
						<button
							type="button"
							class="text-muted-foreground text-center text-sm underline hover:text-foreground"
							onclick={switchToRegister}
						>
							Nu ai cont? Înregistrează-te
						</button>
					</form>
				{:else}
					<h2 class="text-xl font-semibold">Creează cont</h2>
					<p class="text-muted-foreground mt-0.5 text-sm">Alătură-te AuraStay</p>
					<form onsubmit={handleRegisterSubmit} class="mt-4 flex flex-col gap-3">
						{#if registerError}
							<div class="rounded-md border border-destructive/50 bg-destructive/10 px-3 py-2 text-sm text-destructive" role="alert">
								{registerError}
							</div>
						{/if}
						<div class="grid gap-1.5">
							<Label for="mobile-register-username">Nume utilizator</Label>
							<Input id="mobile-register-username" type="text" placeholder="nume" bind:value={username} disabled={registerLoading} autocomplete="username" />
						</div>
						<div class="grid gap-1.5">
							<Label for="mobile-register-email">Email</Label>
							<Input id="mobile-register-email" type="email" placeholder="email@exemplu.ro" bind:value={email} disabled={registerLoading} autocomplete="email" />
						</div>
						<div class="grid gap-1.5">
							<Label for="mobile-register-phone">Telefon</Label>
							<Input id="mobile-register-phone" type="tel" placeholder="07xxxxxxxx" bind:value={phone} disabled={registerLoading} autocomplete="tel" />
						</div>
						<div class="grid gap-1.5">
							<Label for="mobile-register-password">Parolă (min. {MIN_PASSWORD_LENGTH})</Label>
							<Input id="mobile-register-password" type="password" placeholder="••••••••" bind:value={registerPassword} disabled={registerLoading} autocomplete="new-password" />
						</div>
						<Button type="submit" class="w-full" disabled={registerLoading}>
							{registerLoading ? 'Se încarcă...' : 'Înregistrare'}
						</Button>
						<button
							type="button"
							class="text-muted-foreground text-center text-sm underline hover:text-foreground"
							onclick={switchToLogin}
						>
							Ai deja cont? Autentifică-te
						</button>
					</form>
				{/if}
				<a href="/landingpage" class="text-muted-foreground mt-4 block text-center text-sm underline hover:text-foreground">
					Înapoi la pagina principală
				</a>
			</div>
		</div>

		<!-- Mobile theme toggle -->
		<div class="absolute right-3 top-3 z-10 md:hidden">
			<DropdownMenu.Root>
				<DropdownMenu.Trigger
					class={cn(buttonVariants({ variant: 'outline', size: 'icon' }), 'relative border-border bg-background/90 text-foreground shadow-sm backdrop-blur hover:bg-muted dark:border-white/30 dark:bg-white/10 dark:text-white dark:hover:bg-white/20')}
				>
					<SunIcon class="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 !transition-all dark:scale-0 dark:-rotate-90" />
					<MoonIcon class="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 !transition-all dark:scale-100 dark:rotate-0" />
					<span class="sr-only">Toggle theme</span>
				</DropdownMenu.Trigger>
				<DropdownMenu.Content align="end">
					<DropdownMenu.Item onclick={() => setMode('light')}>Light</DropdownMenu.Item>
					<DropdownMenu.Item onclick={() => setMode('dark')}>Dark</DropdownMenu.Item>
					<DropdownMenu.Item onclick={() => resetMode()}>System</DropdownMenu.Item>
				</DropdownMenu.Content>
			</DropdownMenu.Root>
		</div>
	</div>
</div>
