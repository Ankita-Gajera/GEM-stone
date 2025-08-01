import type { User } from "@shared/schema";

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  username: string;
  email: string;
  password: string;
}

export class AuthService {
  private static instance: AuthService;
  private state: AuthState = {
    user: null,
    isAuthenticated: false,
    isLoading: false,
  };

  private constructor() {
    this.loadUserFromStorage();
  }

  static getInstance(): AuthService {
    if (!AuthService.instance) {
      AuthService.instance = new AuthService();
    }
    return AuthService.instance;
  }

  private loadUserFromStorage() {
    try {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        const userData = JSON.parse(storedUser);
        this.state.user = userData;
        this.state.isAuthenticated = true;
      }
    } catch (error) {
      console.error("Failed to load user from storage:", error);
      localStorage.removeItem("user");
    }
  }

  private saveUserToStorage(user: User) {
    try {
      localStorage.setItem("user", JSON.stringify(user));
    } catch (error) {
      console.error("Failed to save user to storage:", error);
    }
  }

  private clearUserFromStorage() {
    localStorage.removeItem("user");
  }

  async login(credentials: LoginCredentials): Promise<User> {
    this.state.isLoading = true;
    
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(credentials),
        credentials: "include",
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Login failed");
      }

      const userData = await response.json();
      this.state.user = userData;
      this.state.isAuthenticated = true;
      this.saveUserToStorage(userData);
      
      return userData;
    } finally {
      this.state.isLoading = false;
    }
  }

  async register(credentials: RegisterCredentials): Promise<User> {
    this.state.isLoading = true;
    
    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(credentials),
        credentials: "include",
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Registration failed");
      }

      const userData = await response.json();
      this.state.user = userData;
      this.state.isAuthenticated = true;
      this.saveUserToStorage(userData);
      
      return userData;
    } finally {
      this.state.isLoading = false;
    }
  }

  logout(): void {
    this.state.user = null;
    this.state.isAuthenticated = false;
    this.clearUserFromStorage();
  }

  getCurrentUser(): User | null {
    return this.state.user;
  }

  isLoggedIn(): boolean {
    return this.state.isAuthenticated;
  }

  isLoadingAuth(): boolean {
    return this.state.isLoading;
  }

  async updateUserWallet(walletAddress: string): Promise<User | null> {
    if (!this.state.user) {
      throw new Error("No user logged in");
    }

    try {
      const response = await fetch(`/api/users/${this.state.user.id}/wallet`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ walletAddress }),
        credentials: "include",
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to update wallet");
      }

      const updatedUser = await response.json();
      this.state.user = updatedUser;
      this.saveUserToStorage(updatedUser);
      
      return updatedUser;
    } catch (error) {
      console.error("Failed to update user wallet:", error);
      throw error;
    }
  }

  async refreshUser(): Promise<User | null> {
    if (!this.state.user) {
      return null;
    }

    try {
      const response = await fetch(`/api/users/${this.state.user.id}`, {
        credentials: "include",
      });

      if (!response.ok) {
        if (response.status === 401) {
          this.logout();
          return null;
        }
        throw new Error("Failed to refresh user data");
      }

      const userData = await response.json();
      this.state.user = userData;
      this.saveUserToStorage(userData);
      
      return userData;
    } catch (error) {
      console.error("Failed to refresh user:", error);
      return null;
    }
  }
}

export const authService = AuthService.getInstance();
