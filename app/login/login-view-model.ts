import { Observable, Frame } from '@nativescript/core';
import api, { MeResponse } from '../services/api';
import { friendlyError, validateCredentials } from '../services/rules';

export class LoginViewModel extends Observable {
  constructor(message?: string) {
    super();
    this.set('da', '');
    this.set('password', '');
    this.set('error', '');
    this.set('info', message || '');
    this.set('loading', false);

    // Jeton déjà enregistré : on vérifie la session une seule fois, puis on transmet le profil
    // à l'écran suivant (il n'a pas besoin de rappeler /me).
    if (!message && api.getToken()) {
      this.set('info', 'Vérification de la session...');
      this.set('loading', true);
      api
        .me()
        .then((profile) => this.goToConnected(profile))
        .catch((err) => {
          this.set('info', err.status === 401 ? 'Session expirée' : '');
          if (err.status !== 401) this.set('error', friendlyError(err, 'profile'));
        })
        .finally(() => this.set('loading', false));
    }
  }

  private goToConnected(profile?: MeResponse) {
    Frame.topmost().navigate({ moduleName: 'connected/connected-page', clearHistory: true, context: { profile } });
  }

  public async onLogin() {
    if (this.get('loading')) return; // un deuxième appui pendant la requête est ignoré
    this.set('error', '');
    this.set('info', '');

    const da = (this.get('da') || '').toString().trim();
    const password = (this.get('password') || '').toString();
    const invalid = validateCredentials(da, password);
    if (invalid) {
      this.set('error', invalid);
      return;
    }

    this.set('loading', true);
    try {
      await api.login(da, password);
      this.goToConnected();
    } catch (err: any) {
      this.set('error', friendlyError(err, 'login'));
    } finally {
      this.set('loading', false);
    }
  }
}
