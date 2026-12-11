import { EventData, Frame, Page } from '@nativescript/core';
import { ConnectedViewModel } from './connected-view-model';

export function onNavigatingTo(args: EventData) {
  const page = <Page>args.object;
  const vm = new ConnectedViewModel(page);
  page.bindingContext = vm;
}

export function onLogout(args: EventData) {
  const page = (<Page>args.object).page || (args.object as any);
  const vm = <ConnectedViewModel>page.bindingContext;
  vm.logout();
}
