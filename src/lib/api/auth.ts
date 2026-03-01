import { PUBLIC_SERVER_URL } from '$env/static/public';
import type { LoginDto, RegisterDto, TokenResponseDto, User } from '$lib/types';

const AUTH_ACCESS_TOKEN_KEY = 'aurastay_access_token';
const AUTH_REFRESH_TOKEN_KEY = 'aurastay_refresh_token';

function getStorage(rememberMe: boolean): Storage {
	if (typeof window === 'undefined') return undefined!;
	return rememberMe ? window.localStorage : window.sessionStorage;
}

function storeTokens(tokens: TokenResponseDto, rememberMe: boolean): void {
	if (typeof window === 'undefined') return;
	const storage = getStorage(rememberMe);
	// Clear the other storage so we don't have tokens in both
	const other = rememberMe ? window.sessionStorage : window.localStorage;
	other.removeItem(AUTH_ACCESS_TOKEN_KEY);
	other.removeItem(AUTH_REFRESH_TOKEN_KEY);
	storage.setItem(AUTH_ACCESS_TOKEN_KEY, tokens.accessToken);
	storage.setItem(AUTH_REFRESH_TOKEN_KEY, tokens.refreshToken);
}

function getStorageWithTokens(): Storage | null {
	if (typeof window === 'undefined') return null;
	if (window.localStorage.getItem(AUTH_ACCESS_TOKEN_KEY)) return window.localStorage;
	if (window.sessionStorage.getItem(AUTH_ACCESS_TOKEN_KEY)) return window.sessionStorage;
	return null;
}

function getBaseUrl(): string {
	const base = (PUBLIC_SERVER_URL ?? '').trim().replace(/\/$/, '');
	if (!base) {
		throw new Error('PUBLIC_SERVER_URL lipsește din .env');
	}
	return base;
}

async function handleErrorResponse(res: Response, fallbackMessage: string): Promise<never> {
	const text = await res.text();
	let message = `${fallbackMessage} (${res.status})`;
	try {
		const json = JSON.parse(text);
		if (json.message) message = json.message;
		else if (json.title) message = json.title;
	} catch {
		if (text) message = text;
	}
	throw new Error(message);
}

export type LoginOptions = { rememberMe?: boolean };

export async function login(
	credentials: LoginDto,
	options: LoginOptions = {}
): Promise<TokenResponseDto> {
	const { rememberMe = true } = options;
	const url = `${getBaseUrl()}/api/Auth/login`;
	const res = await fetch(url, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(credentials)
	});

	if (!res.ok) {
		await handleErrorResponse(res, 'Autentificare eșuată');
	}

	const data: TokenResponseDto = await res.json();
	storeTokens(data, rememberMe);
	return data;
}

/** Înregistrare cont nou. Returnează User; nu loghează automat – redirect la /login. */
export async function register(data: RegisterDto): Promise<User> {
	const url = `${getBaseUrl()}/api/Auth/register`;
	const res = await fetch(url, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(data)
	});

	if (!res.ok) {
		await handleErrorResponse(res, 'Înregistrare eșuată');
	}

	return res.json();
}

export function getAccessToken(): string | null {
	const storage = getStorageWithTokens();
	return storage?.getItem(AUTH_ACCESS_TOKEN_KEY) ?? null;
}

export function getRefreshToken(): string | null {
	const storage = getStorageWithTokens();
	return storage?.getItem(AUTH_REFRESH_TOKEN_KEY) ?? null;
}

export function clearTokens(): void {
	if (typeof window !== 'undefined') {
		window.localStorage.removeItem(AUTH_ACCESS_TOKEN_KEY);
		window.localStorage.removeItem(AUTH_REFRESH_TOKEN_KEY);
		window.sessionStorage.removeItem(AUTH_ACCESS_TOKEN_KEY);
		window.sessionStorage.removeItem(AUTH_REFRESH_TOKEN_KEY);
	}
}

export function isAuthenticated(): boolean {
	return !!getAccessToken();
}

export function getRoleFromToken(): string | null {
	const token = getAccessToken();
	if (!token) return null;
	try {
		const payload = token.split('.')[1];
		if (!payload) return null;
		const decoded = JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/')));
		const role =
			decoded.role ??
			decoded['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'];
		return typeof role === 'string' ? role : null;
	} catch {
		return null;
	}
}
