import { Observable, Frame } from '@nativescript/core';
import api, { MeResponse } from '../services/api';
import { friendlyError } from '../services/rules';

export class ConnectedViewModel extends Observable {
  constructor(profile?: MeResponse) {
    super();
    this.set('error', '');
    this.set('loading', false);
    // Profil déjà reçu de l'écran de connexion : affiché tout de suite, sans second appel à /me.
    if (profile) this.show(profile);
    else this.loadMe();
  }

  private show(me: MeResponse) {
    this.set('name', me.name);
    this.set('da', me.da);
    this.set('group', me.group);
    this.set('program', me.program);
    this.set('code_secret', me.code_secret || '');
  }

  async loadMe() {
    this.set('error', '');
    this.set('loading', true);
    try {
      this.show(await api.me());
    } catch (err: any) {
      if (err.status === 401) {
        api.clearToken();
        Frame.topmost().navigate({ moduleName: 'login/login-page', clearHistory: true, context: { msg: 'Session expirée' } });
      } else {
        this.set('error', friendlyError(err, 'profile'));
      }
    } finally {
      this.set('loading', false);
    }
  }

  logout() {
    api.clearToken();
    Frame.topmost().navigate({ moduleName: 'login/login-page', clearHistory: true });
  }
}
