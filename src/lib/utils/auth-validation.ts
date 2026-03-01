export const MIN_PASSWORD_LENGTH = 6;

export interface LoginData {
	loginIdentifier: string;
	password: string;
}

export interface RegisterData {
	username: string;
	email: string;
	phone: string;
	password: string;
}

export function validateLogin(data: LoginData): { valid: true } | { valid: false; error: string } {
	if (!data.loginIdentifier?.trim() || !data.password) {
		return { valid: false, error: 'Introdu identificatorul (utilizator sau email) și parola.' };
	}
	return { valid: true };
}

export function validateRegister(
	data: RegisterData
): { valid: true } | { valid: false; error: string } {
	if (!data.username?.trim()) {
		return { valid: false, error: 'Introdu numele de utilizator.' };
	}
	if (!data.email?.trim()) {
		return { valid: false, error: 'Introdu adresa de email.' };
	}
	if (!data.phone?.trim()) {
		return { valid: false, error: 'Introdu numărul de telefon.' };
	}
	if (data.password.length < MIN_PASSWORD_LENGTH) {
		return {
			valid: false,
			error: `Parola trebuie să aibă cel puțin ${MIN_PASSWORD_LENGTH} caractere.`
		};
	}
	return { valid: true };
}
