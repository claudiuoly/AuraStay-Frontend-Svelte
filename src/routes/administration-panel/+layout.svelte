<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import * as auth from '$lib/api/auth';
	import * as Sidebar from '$lib/components/ui/sidebar/index.js';
	import * as DropdownMenu from '$lib/components/ui/dropdown-menu/index.js';
	import AppSidebar from '$lib/components/admin/AppSidebar.svelte';
	import { ThemeToggle } from '$lib/components/auth';
	import UserIcon from '@lucide/svelte/icons/user';
	import LogOutIcon from '@lucide/svelte/icons/log-out';

	let { children } = $props();

	function handleLogout() {
		auth.clearTokens();
		goto(resolve('/landingpage'));
	}
</script>

<Sidebar.Provider>
	<AppSidebar />
	<main class="flex min-h-dvh w-full flex-col">
		<header
			class="flex h-14 shrink-0 items-center gap-2 border-b border-border px-4 sticky top-0 z-10 bg-background"
		>
			<Sidebar.Trigger />
			<div class="flex flex-1 items-center justify-end gap-2">
				<ThemeToggle />
				<DropdownMenu.Root>
					<DropdownMenu.Trigger
						class="flex size-9 items-center justify-center rounded-full hover:bg-accent hover:text-accent-foreground"
					>
						<UserIcon class="size-5" />
						<span class="sr-only">Cont</span>
					</DropdownMenu.Trigger>
					<DropdownMenu.Content align="end" class="w-48">
						<DropdownMenu.Item>Contul meu</DropdownMenu.Item>
						<DropdownMenu.Separator />
						<DropdownMenu.Item class="cursor-pointer" onSelect={handleLogout}>
							<LogOutIcon class="mr-2 size-4" />
							Logout
						</DropdownMenu.Item>
					</DropdownMenu.Content>
				</DropdownMenu.Root>
			</div>
		</header>
		<div class="flex-1 overflow-auto p-4 md:p-6">
			{@render children()}
		</div>
	</main>
</Sidebar.Provider>
