import { AfterContentChecked, AfterContentInit, AfterViewChecked, AfterViewInit, Component, DoCheck, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';

@Component({
  selector: 'products-price-page',
  templateUrl: './product.component.html',
  styleUrl: './product.component.css'
})
export class ProductComponent implements
OnInit,
OnChanges,
DoCheck,
AfterContentInit,
AfterContentChecked,
AfterViewInit,
AfterViewChecked,
OnDestroy {

  public isProductVisible: boolean = false;
  public currentPrice: number = 10;

  constructor() {
    console.log("constructor");
  }

  ngOnInit(): void {
    console.log("ngOnInit");
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log("ngOnChanges");
  }

  ngDoCheck(): void {
    console.log("ngDoCheck");
  }

  // Se inicializa el contenido
  ngAfterContentInit(): void {
    console.log("ngAfterContentInit");
  }

  // Ocurre después de la verificación de inicialización del contenido
  ngAfterContentChecked(): void {
    console.log("ngAfterContentChecked");
  }

  // Los After los podemos utilizar después de que cambia algo en la pantala
  ngAfterViewInit(): void {
    console.log("ngAfterViewInit");
  }

  ngAfterViewChecked(): void {
    console.log("ngAfterViewChecked");
  }

  // Sirve para limpiar la memoria al destruir un componente y su código
  ngOnDestroy(): void {
    console.log("ngOnDestroy");
  }

  increasePrice(): void {
    this.currentPrice++;
  }

}
