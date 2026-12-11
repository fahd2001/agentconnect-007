import { EventData, Frame, Page } from '@nativescript/core';
import { LoginViewModel } from './login-view-model';

export function onNavigatingTo(args: EventData) {
  const page = <Page>args.object;
  const vm = new LoginViewModel(page);
  page.bindingContext = vm;

  // show session expired message if passed in context
  const ctx: any = (args as any).context;
  if (ctx && ctx.msg) {
    vm.set('info', ctx.msg);
  }
}

export function onLogin(args: EventData) {
  const page = (<Page>args.object).page || (args.object as any);
  const vm = <LoginViewModel>page.bindingContext;
  vm.onLogin();
}
