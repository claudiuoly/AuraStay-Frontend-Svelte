export interface LoginDto {
	loginIdentifier: string;
	password: string;
}

export interface RegisterDto {
	username: string;
	email: string;
	phone: string;
	password: string;
}

export interface TokenResponseDto {
	accessToken: string;
	refreshToken: string;
}

export interface User {
	id: string;
	username: string;
	email: string;
	phone: string | null;
	role?: string;
}
