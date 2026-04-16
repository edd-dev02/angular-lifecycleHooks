import { Component, Input, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';

@Component({
  selector: 'products-price',
  templateUrl: './price.component.html',
  styleUrl: './price.component.css'
})
export class PriceComponent implements OnInit, OnChanges, OnDestroy {

  @Input()
  public price: number = 0;

  ngOnInit(): void {
    console.log("componente HIJO: ngOnInit");
  }

  // Se dispara antes de OnInit, solo funciona si implementamos un @Input
  ngOnChanges(changes: SimpleChanges): void {
    console.log("componente HIJO: ngOnChanges");
    console.log({changes});
  }
  ngOnDestroy(): void {
    console.log("componente HIJO: ngOnDesttroy");
  }

}
