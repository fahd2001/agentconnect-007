import { Observable, Frame } from '@nativescript/core';
import api from '../services/api';

export class LoginViewModel extends Observable {
  constructor(private page?: any) {
    super();
    this.set('da', '');
    this.set('password', '');
    this.set('error', '');
    this.set('info', '');
    this.set('loading', false);

    // On construct, if token exists, try to call /me/ and navigate
    const token = api.getToken();
    if (token) {
      this.set('info', 'Vérification de la session...');
      api
        .me()
        .then(() => {
          Frame.topmost().navigate({ moduleName: 'connected/connected-page', clearHistory: true });
        })
          .catch(() => {
            // token invalid -> cleared by api
            // Show explicit message as requested by the exam instructions
            this.set('info', 'Session expirée');
          });
    }
  }

  public async onLogin() {
    this.set('error', '');
    this.set('info', '');

    const da = (this.get('da') || '').toString().trim();
    const password = (this.get('password') || '').toString();

    if (!da) {
      this.set('error', 'Le DA est requis.');
      return;
    }
    if (!password) {
      this.set('error', 'Le mot de passe est requis.');
      return;
    }

    this.set('loading', true);
    try {
      await api.login(da, password);
      // navigate to connected
      Frame.topmost().navigate({ moduleName: 'connected/connected-page', clearHistory: true });
    } catch (err: any) {
      if (err.status === 401) {
        this.set('error', 'DA ou mot de passe incorrect.');
      } else {
        this.set('error', err.message || 'Erreur lors de la connexion.');
      }
    } finally {
      this.set('loading', false);
    }
  }
}
