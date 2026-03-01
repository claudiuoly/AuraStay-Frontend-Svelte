<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import * as auth from '$lib/api/auth';
	import {
		AuthImagePanel,
		LoginForm,
		RegisterForm,
		ThemeToggle
	} from '$lib/components/auth';
	import { validateLogin, validateRegister } from '$lib/utils/auth-validation';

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

	$effect(() => {
		const m = page.url.searchParams.get('mode');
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
		const result = validateLogin({ loginIdentifier, password });
		if (!result.valid) {
			loginError = result.error;
			return;
		}
		loginLoading = true;
		try {
			await auth.login(
				{ loginIdentifier: loginIdentifier.trim(), password },
				{ rememberMe }
			);
			const role = auth.getRoleFromToken();
			const staffRoles = ['SUPERADMIN', 'ADMIN', 'EMPLOYEE'];
			if (role && staffRoles.includes(role)) {
				await goto(resolve('/administration-panel'));
			} else {
				await goto(resolve('/in-lucru'));
			}
		} catch (err) {
			loginError = err instanceof Error ? err.message : 'Autentificare eșuată.';
		} finally {
			loginLoading = false;
		}
	}

	async function handleRegisterSubmit(e: Event) {
		e.preventDefault();
		registerError = '';
		const result = validateRegister({
			username,
			email,
			phone,
			password: registerPassword
		});
		if (!result.valid) {
			registerError = result.error;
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
			username = '';
			email = '';
			phone = '';
			registerPassword = '';
			registerError = '';
			mode = 'login';
			await goto(resolve('/login?registered=1'));
		} catch (err) {
			registerError = err instanceof Error ? err.message : 'Înregistrare eșuată.';
		} finally {
			registerLoading = false;
		}
	}

	const showRegisteredMessage = $derived(page.url.searchParams.get('registered') === '1');
</script>

<svelte:head>
	<title>{mode === 'login' ? 'Autentificare' : 'Înregistrare'} – AuraStay</title>
	<link rel="preload" as="image" href="/auth/login.jpg" type="image/jpeg" fetchpriority="high" />
	<link rel="preload" as="image" href="/auth/register.jpg" type="image/jpeg" fetchpriority="high" />
</svelte:head>

<div class="fixed inset-0 -z-[1] h-0 w-0 overflow-hidden opacity-0" aria-hidden="true">
	<img src="/auth/login.jpg" alt="" loading="eager" fetchpriority="high" />
	<img src="/auth/register.jpg" alt="" loading="eager" fetchpriority="high" />
</div>

<div class="relative flex min-h-dvh w-full overflow-hidden bg-background">
	<!-- Desktop layout -->
	<div class="auth-grid relative hidden w-full flex-1 md:grid md:grid-cols-2">
		<div
			class="auth-form-col flex flex-col items-center justify-center px-6 py-10 md:px-12"
			aria-hidden={mode === 'login'}
		>
			<RegisterForm
				bind:username
				bind:email
				bind:phone
				bind:password={registerPassword}
				error={registerError}
				loading={registerLoading}
				onSwitchToLogin={switchToLogin}
				onSubmit={handleRegisterSubmit}
			/>
		</div>

		<div
			class="auth-form-col flex flex-col items-center justify-center px-6 py-10 md:px-12"
			aria-hidden={mode === 'register'}
		>
			<LoginForm
				bind:identifier={loginIdentifier}
				bind:password
				bind:rememberMe
				error={loginError}
				loading={loginLoading}
				showRegisteredMessage={showRegisteredMessage}
				onSwitchToRegister={switchToRegister}
				onSubmit={handleLoginSubmit}
			/>
		</div>

		<div
			class="auth-slide-panel absolute inset-y-0 left-0 z-10 w-1/2 overflow-hidden transition-transform duration-500 ease-in-out"
			style="transform: {mode === 'login' ? 'translateX(0)' : 'translateX(100%)'};"
		>
			<AuthImagePanel mode={mode} variant="desktop" />
		</div>

		<div class="absolute right-4 top-4 z-20 md:right-6 md:top-6">
			<ThemeToggle />
		</div>
	</div>

	<!-- Mobile layout -->
	<div class="auth-mobile flex w-full flex-col md:hidden">
		<AuthImagePanel mode={mode} variant="mobile" />

		<div class="flex flex-1 flex-col overflow-auto px-4 py-6">
			<div class="mx-auto w-full max-w-sm">
				{#if mode === 'login'}
					<LoginForm
						bind:identifier={loginIdentifier}
						bind:password
						bind:rememberMe
						error={loginError}
						loading={loginLoading}
						showRegisteredMessage={showRegisteredMessage}
						onSwitchToRegister={switchToRegister}
						onSubmit={handleLoginSubmit}
						idPrefix="mobile-login"
						compact
					/>
				{:else}
					<RegisterForm
						bind:username
						bind:email
						bind:phone
						bind:password={registerPassword}
						error={registerError}
						loading={registerLoading}
						onSwitchToLogin={switchToLogin}
						onSubmit={handleRegisterSubmit}
						idPrefix="mobile-register"
						compact
					/>
				{/if}
			</div>
		</div>

		<div class="absolute right-3 top-3 z-10 md:hidden">
			<ThemeToggle />
		</div>
	</div>
</div>
