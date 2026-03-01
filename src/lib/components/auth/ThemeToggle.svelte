<script lang="ts">
	import { buttonVariants } from '$lib/components/ui/button';
	import * as DropdownMenu from '$lib/components/ui/dropdown-menu';
	import { cn } from '$lib/utils';
	import SunIcon from '@lucide/svelte/icons/sun';
	import MoonIcon from '@lucide/svelte/icons/moon';
	import { resetMode, setMode } from 'mode-watcher';

	interface Props {
		class?: string;
	}
	let { class: className = '' }: Props = $props();
</script>

<DropdownMenu.Root>
	<DropdownMenu.Trigger
		class={cn(buttonVariants({ variant: 'outline', size: 'icon' }), 'relative cursor-pointer border-border bg-background/90 text-foreground shadow-sm backdrop-blur hover:bg-muted dark:border-white/30 dark:bg-white/10 dark:text-white dark:hover:bg-white/20', className)}
	>
		<SunIcon class="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all! dark:scale-0 dark:-rotate-90" />
		<MoonIcon class="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all! dark:scale-100 dark:rotate-0" />
		<span class="sr-only">Toggle theme</span>
	</DropdownMenu.Trigger>
	<DropdownMenu.Content align="end">
		<DropdownMenu.Item class="cursor-pointer" onclick={() => setMode('light')}>Light</DropdownMenu.Item>
		<DropdownMenu.Item class="cursor-pointer" onclick={() => setMode('dark')}>Dark</DropdownMenu.Item>
		<DropdownMenu.Item class="cursor-pointer" onclick={() => resetMode()}>System</DropdownMenu.Item>
	</DropdownMenu.Content>
</DropdownMenu.Root>
