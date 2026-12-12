import { EventData, NavigatedData, Page } from '@nativescript/core';
import { ConnectedViewModel } from './connected-view-model';
import type { MeResponse } from '../services/api';

export function onNavigatingTo(args: NavigatedData) {
  const page = <Page>args.object;
  const ctx = page.navigationContext as { profile?: MeResponse } | undefined;
  page.bindingContext = new ConnectedViewModel(ctx?.profile);
}

export function onRefresh(args: EventData) {
  const page = (<any>args.object).page as Page;
  (<ConnectedViewModel>page.bindingContext).loadMe();
}

export function onLogout(args: EventData) {
  const page = (<any>args.object).page as Page;
  (<ConnectedViewModel>page.bindingContext).logout();
}
