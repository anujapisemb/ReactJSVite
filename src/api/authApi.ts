const AUTH_LOGIN_URL = 'https://api.escuelajs.co/api/v1/auth/login';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  refresh_token: string;
}

export class LoginError extends Error {
  status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = 'LoginError';
    this.status = status;
  }
}

export async function login(credentials: LoginRequest): Promise<LoginResponse> {
  let response: Response;

  try {
    response = await fetch(AUTH_LOGIN_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });
  } catch {
    throw new LoginError('Unable to reach the sign-in service.');
  }

  if (!response.ok) {
    let message = 'Invalid email or password.';
    try {
      const data = (await response.json()) as { message?: string | string[] };
      if (Array.isArray(data.message)) {
        message = data.message.join(' ');
      } else if (data.message) {
        message = data.message;
      }
    } catch {
      // ignore parse failures and use the default message
    }
    throw new LoginError(message, response.status);
  }

  return (await response.json()) as LoginResponse;
}
