// src/services/auth.service.ts
// MSAL (Microsoft Authentication Library) integracija za OAuth2/SSO
import { PublicClientApplication, Configuration, AccountInfo } from '@azure/msal-browser';

// MSAL konfiguracija - placeholder vrednosti iz manifest.xml
const MSAL_CONFIG: Configuration = {
  auth: {
    clientId: 'YOUR-AAD-APP-ID-GUID', // Treba zameniti sa pravim Client ID
    authority: 'https://login.microsoftonline.com/common', // ili tenant-specific
    redirectUri: window.location.origin,
  },
  cache: {
    cacheLocation: 'sessionStorage',
    storeAuthStateInCookie: false,
  },
};

class AuthService {
  private msalInstance: PublicClientApplication;
  private currentAccount: AccountInfo | null = null;

  constructor() {
    this.msalInstance = new PublicClientApplication(MSAL_CONFIG);
    this.initializeMsal();
  }

  private async initializeMsal() {
    try {
      await this.msalInstance.initialize();
      const accounts = this.msalInstance.getAllAccounts();
      if (accounts.length > 0) {
        this.currentAccount = accounts[0];
      }
    } catch (error) {
      console.error('MSAL initialization failed:', error);
    }
  }

  /**
   * Prijavljuje korisnika kroz Microsoft OAuth2
   */
  async login(): Promise<AccountInfo | null> {
    try {
      const loginRequest = {
        scopes: ['openid', 'profile', 'email'],
        prompt: 'select_account' as const,
      };

      const response = await this.msalInstance.loginPopup(loginRequest);
      this.currentAccount = response.account;
      return response.account;
    } catch (error) {
      console.error('Login failed:', error);
      throw new Error('Neuspješna prijava. Pokušajte ponovo.');
    }
  }

  /**
   * Odjavljuje korisnika
   */
  async logout(): Promise<void> {
    try {
      if (this.currentAccount) {
        await this.msalInstance.logoutPopup({
          account: this.currentAccount,
        });
        this.currentAccount = null;
      }
    } catch (error) {
      console.error('Logout failed:', error);
      throw new Error('Neuspješna odjava.');
    }
  }

  /**
   * Vraća trenutno prijavljenog korisnika
   */
  getCurrentUser(): AccountInfo | null {
    return this.currentAccount;
  }

  /**
   * Proverava da li je korisnik prijavljen
   */
  isAuthenticated(): boolean {
    return this.currentAccount !== null;
  }

  /**
   * Dobija access token za Microsoft Graph API
   */
  async getAccessToken(): Promise<string | null> {
    if (!this.currentAccount) {
      throw new Error('Korisnik nije prijavljen');
    }

    try {
      const tokenRequest = {
        scopes: ['https://graph.microsoft.com/Files.ReadWrite'],
        account: this.currentAccount,
      };

      const response = await this.msalInstance.acquireTokenSilent(tokenRequest);
      return response.accessToken;
    } catch (error) {
      console.error('Token acquisition failed:', error);
      throw new Error('Neuspješno dobijanje tokena. Pokušajte ponovo da se prijavite.');
    }
  }
}

export default new AuthService();
