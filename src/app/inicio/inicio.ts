import { Component } from '@angular/core';

@Component({
  selector: 'inicio-page',
  standalone: true,
  template: `
    <h1>{{ titulo }}</h1>
    <button (click)="cambiarTitulo()">Cambiar Título</button>
  `
})
export class Inicio {
  titulo = 'Página de Inicio';
  cambiarTitulo() { this.titulo = '¡Bienvenidos a Angular!'; }
}
