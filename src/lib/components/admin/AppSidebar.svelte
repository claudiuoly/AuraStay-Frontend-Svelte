<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import * as Sidebar from '$lib/components/ui/sidebar/index.js';
	import { useSidebar } from '$lib/components/ui/sidebar/index.js';
	import LayoutDashboardIcon from '@lucide/svelte/icons/layout-dashboard';
	import StarIcon from '@lucide/svelte/icons/star';

	const sidebar = useSidebar();

	/** Paginile din panoul de administrare. Extinde după nevoie. */
	const navItems = [
		{ title: 'Panou general', url: resolve('/administration-panel'), icon: LayoutDashboardIcon }
		// Adaugă aici pagini viitoare: Camere, Rezervări, Clienți, etc.
	];

	function isActive(url: string): boolean {
		const path = page.url.pathname;
		const base = resolve('/administration-panel');
		if (url === base) return path === base || path === base + '/';
		return path.startsWith(url);
	}
</script>

<Sidebar.Root collapsible="icon">
	<Sidebar.Header class="px-2 py-3">
		<a
			href={resolve('/landingpage')}
			class="flex items-center justify-center gap-2"
		>
			{#if sidebar.state === 'expanded' || sidebar.isMobile}
				<span class="text-[#a38a58] text-3xl font-semibold tracking-tight">
					AuraStay
				</span>
			{:else}
				<StarIcon class="size-7 shrink-0 text-[#a38a58]" />
			{/if}
		</a>
	</Sidebar.Header>
	<Sidebar.Content class="overflow-y-auto">
		<Sidebar.Group>
			<Sidebar.GroupContent>
				<Sidebar.Menu>
					{#each navItems as item (item.title)}
						<Sidebar.MenuItem>
							<Sidebar.MenuButton
								tooltipContent={item.title}
								isActive={isActive(item.url)}
							>
								{#snippet child({ props })}
									<a href={item.url} {...props}>
										<item.icon />
										<span>{item.title}</span>
									</a>
								{/snippet}
							</Sidebar.MenuButton>
						</Sidebar.MenuItem>
					{/each}
				</Sidebar.Menu>
			</Sidebar.GroupContent>
		</Sidebar.Group>
	</Sidebar.Content>
</Sidebar.Root>
