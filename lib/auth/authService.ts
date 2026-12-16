export interface AdminUser {
  id: string;
  username: string;
  role: 'superadmin' | 'agent' | 'editor';
  name: string;
}

export interface AuthResult {
  success: boolean;
  user?: AdminUser;
  token?: string;
  error?: string;
}

export interface IAuthService {
  login(password: string, username?: string): Promise<AuthResult>;
  logout(): Promise<void> | void;
  checkSession(): Promise<{ authenticated: boolean; user: AdminUser | null }>;
  isAuthenticated(): boolean;
  getCurrentUser(): AdminUser | null;
  getSessionToken(): string | null;
}

const STORAGE_AUTH_KEY = 'ovvi_admin_auth_session';
const STORAGE_USER_KEY = 'ovvi_admin_user_profile';

/**
 * Non-secret key accepted only by the local / unit-test adapter below.
 * It never grants access to the real admin API, which checks the bcrypt hash
 * stored in PostgreSQL. Never put a real password here.
 */
export const LOCAL_DEV_AUTH_KEY = 'local-dev-only';

/**
 * Local / Unit-Test Adapter (used in Node test runner when window is undefined)
 */
export class LocalDevAuthAdapter implements IAuthService {
  async login(password: string, username = 'admin@oasisvilleverteimmo.ma'): Promise<AuthResult> {
    await new Promise((resolve) => setTimeout(resolve, 100));
    const cleanPass = password.trim();

    if (cleanPass === LOCAL_DEV_AUTH_KEY) {
      const user: AdminUser = {
        id: 'usr_ovvi_001',
        username,
        role: 'superadmin',
        name: "Directeur d'Agence Oasis",
      };
      const sessionToken = `ovvi_session_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;

      if (typeof window !== 'undefined') {
        try {
          sessionStorage.setItem(STORAGE_AUTH_KEY, sessionToken);
          sessionStorage.setItem(STORAGE_USER_KEY, JSON.stringify(user));
        } catch { }
      }

      return { success: true, user, token: sessionToken };
    }

    return { success: false, error: 'Mot de passe administrateur incorrect.' };
  }

  logout(): void {
    if (typeof window !== 'undefined') {
      try {
        sessionStorage.removeItem(STORAGE_AUTH_KEY);
        sessionStorage.removeItem(STORAGE_USER_KEY);
      } catch { }
    }
  }

  async checkSession(): Promise<{ authenticated: boolean; user: AdminUser | null }> {
    return {
      authenticated: this.isAuthenticated(),
      user: this.getCurrentUser(),
    };
  }

  isAuthenticated(): boolean {
    if (typeof window === 'undefined') return false;
    try {
      return Boolean(sessionStorage.getItem(STORAGE_AUTH_KEY));
    } catch {
      return false;
    }
  }

  getCurrentUser(): AdminUser | null {
    if (typeof window === 'undefined') return null;
    try {
      const saved = sessionStorage.getItem(STORAGE_USER_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  }

  getSessionToken(): string | null {
    if (typeof window === 'undefined') return null;
    try {
      return sessionStorage.getItem(STORAGE_AUTH_KEY);
    } catch {
      return null;
    }
  }
}

/**
 * Production PostgreSQL + HttpOnly Cookie Adapter
 */
export class PostgresApiAuthAdapter implements IAuthService {
  async login(password: string, username?: string): Promise<AuthResult> {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        return { success: false, error: data.error || 'Identifiants invalides.' };
      }

      if (typeof window !== 'undefined' && data.user) {
        try {
          sessionStorage.setItem(STORAGE_USER_KEY, JSON.stringify(data.user));
        } catch { }
      }

      return { success: true, user: data.user };
    } catch {
      return { success: false, error: 'Connexion au serveur impossible.' };
    }
  }

  async logout(): Promise<void> {
    if (typeof window !== 'undefined') {
      try {
        sessionStorage.removeItem(STORAGE_AUTH_KEY);
        sessionStorage.removeItem(STORAGE_USER_KEY);
      } catch { }
    }
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include',
      });
    } catch { }
  }

  async checkSession(): Promise<{ authenticated: boolean; user: AdminUser | null }> {
    try {
      const res = await fetch('/api/auth/me', {
        method: 'GET',
        credentials: 'include',
        cache: 'no-store',
      });
      if (!res.ok) {
        return { authenticated: false, user: null };
      }
      const data = await res.json();
      if (data.authenticated && data.user) {
        if (typeof window !== 'undefined') {
          try {
            sessionStorage.setItem(STORAGE_USER_KEY, JSON.stringify(data.user));
          } catch { }
        }
        return { authenticated: true, user: data.user };
      }

      if (typeof window !== 'undefined') {
        try {
          sessionStorage.removeItem(STORAGE_USER_KEY);
        } catch { }
      }
      return { authenticated: false, user: null };
    } catch {
      return { authenticated: false, user: null };
    }
  }

  isAuthenticated(): boolean {
    return Boolean(this.getCurrentUser());
  }

  getCurrentUser(): AdminUser | null {
    if (typeof window === 'undefined') return null;
    try {
      const saved = sessionStorage.getItem(STORAGE_USER_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  }

  getSessionToken(): string | null {
    return null; // Managed securely via HttpOnly cookie
  }
}

export const authService: IAuthService =
  typeof window !== 'undefined'
    ? new PostgresApiAuthAdapter()
    : new LocalDevAuthAdapter();