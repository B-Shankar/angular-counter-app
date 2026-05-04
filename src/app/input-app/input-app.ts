import { Component, signal, WritableSignal } from '@angular/core';

@Component({
  selector: 'app-input-app',
  imports: [],
  templateUrl: './input-app.html',
  styleUrl: './input-app.css',
})
export class InputApp {

  name: WritableSignal<string> = signal<string>('');

  resetToDefault() {
    this.name.set('Bhimashankar Holkundi');
  }

  handleInputValue(val: string) {
    this.name.set(val);
  }
}
