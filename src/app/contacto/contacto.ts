// contacto.ts
import { Component } from '@angular/core';

@Component({
  selector: 'contacto-page',
  standalone: true,
  template: `
    <h1>Contacto</h1>
    <form>
      <label>Nombre:</label>
      <input type="text" placeholder="Nombre"><br><br>
      <label>Email:</label>
      <input type="email" placeholder="Email"><br><br>
      <label>Mensaje:</label>
      <textarea placeholder="Mensaje"></textarea><br><br>
      <button type="button" (click)="enviar()">Enviar</button>
    </form>
  `
})
export class Contacto {
  enviar() { alert('Mensaje enviado'); }
}

