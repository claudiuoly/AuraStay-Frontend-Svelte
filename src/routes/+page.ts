import { redirect } from '@sveltejs/kit';

/** Rădăcina "/" redirecționează la landing page. */
export function load() {
	throw redirect(302, '/landingpage');
}
