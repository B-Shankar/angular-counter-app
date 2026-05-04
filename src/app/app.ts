import { Component, signal, WritableSignal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { InputApp } from './input-app/input-app';
import { StyleApp } from './style-app/style-app';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, InputApp, StyleApp],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('counter-app');

  counter: WritableSignal<number> = signal<number>(0);


  increment() {
    this.counter.update((val) => val + 1);
  }

  decrement() {
    if (this.counter() > 0) {
      this.counter.update((val) => val - 1);
    }
  }

  reset() {
    this.counter.set(0);
  }
}
