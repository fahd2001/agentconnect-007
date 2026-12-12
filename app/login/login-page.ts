import { EventData, NavigatedData, Page } from '@nativescript/core';
import { LoginViewModel } from './login-view-model';

export function onNavigatingTo(args: NavigatedData) {
  const page = <Page>args.object;
  // Le contexte de navigation se lit sur la page (page.navigationContext), pas sur l'événement :
  // c'est ce qui permet d'afficher « Session expirée » après un 401 sur l'écran connecté.
  const ctx = page.navigationContext as { msg?: string } | undefined;
  page.bindingContext = new LoginViewModel(ctx?.msg);
}

export function onLogin(args: EventData) {
  const page = (<any>args.object).page as Page;
  (<LoginViewModel>page.bindingContext).onLogin();
}
