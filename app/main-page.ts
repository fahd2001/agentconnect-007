import { EventData, Page } from '@nativescript/core';
import { createViewModel } from './main-view-model';

export function onNavigatingTo(args: EventData) {
  const page = <Page>args.object;
  page.bindingContext = createViewModel();
}
