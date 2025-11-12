import { Component } from '@angular/core';

@Component({
  selector: 'app-calc',
  templateUrl: './calc.component.html',
  styleUrl: './calc.component.css'
})
export class CalcComponent {
  num1: number = 0;
  num2: number = 0;
  result: number = 0;
  operator: string = "#";

  calculate(op: string) {
    this.operator = op;
    switch(op) {
      case '+': this.result = this.num1 + this.num2; break;
      case '-': this.result = this.num1 - this.num2; break;
      case 'X': this.result = this.num1 * this.num2; break;
      case '÷': this.result = this.num1 / this.num2; break;
      case '^': this.result = this.num1 ** this.num2; break;
      case '%': this.result = this.num1 * (this.num2 / 100); break;
    }
  }
}
