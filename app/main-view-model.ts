import { Observable } from '@nativescript/core';

function getMessage(counter: number) {
  if (counter <= 0) {
    return 'Hoorraaay! You unlocked the NativeScript clicker achievement!';
  } else {
    return `${counter} taps left`;
  }
}

export function createViewModel(): Observable {
  const viewModel = new Observable();
  viewModel.set('counter', 42);
  viewModel.set('message', getMessage(42));

  viewModel.set('onTap', () => {
    const counter = (viewModel.get('counter') as number) - 1;
    viewModel.set('counter', counter);
    viewModel.set('message', getMessage(counter));
  });

  return viewModel;
}
