import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-calculadora',
  imports: [FormsModule],
  templateUrl: './calculadora.html',
  styleUrl: './calculadora.css',
})
export class Calculadora {
dividir() {
this.resultado = this.operando1 / this.operando2; 
}
multiplicar() {
this.resultado = this.operando1 * this.operando2; 
}
restar() {
  this.resultado = this.operando1 - this.operando2;
}
sumar() {
  this.resultado = this.operando1 + this.operando2;
}
  operando1: number = 0;
  operando2: number = 0;
  resultado: number = 0;


}
