import { Observable, Frame } from '@nativescript/core';
import api from '../services/api';

export class ConnectedViewModel extends Observable {
  constructor(private page?: any) {
    super();
    this.set('name', '');
    this.set('da', '');
    this.set('group', '');
    this.set('program', '');
    this.set('code_secret', '');
    this.set('error', '');

    this.loadMe();
  }

  async loadMe() {
    this.set('error', '');
    try {
      const me = await api.me();
      this.set('name', me.name);
      this.set('da', me.da);
      this.set('group', me.group);
      this.set('program', me.program);
      this.set('code_secret', me.code_secret || '');
    } catch (err: any) {
      if (err.status === 401) {
        api.clearToken();
        Frame.topmost().navigate({ moduleName: 'login/login-page', clearHistory: true, context: { msg: 'Session expirée' } });
      } else {
        this.set('error', err.message || 'Erreur lors de la récupération du profil.');
      }
    }
  }

  logout() {
    api.clearToken();
    Frame.topmost().navigate({ moduleName: 'login/login-page', clearHistory: true });
  }
}
