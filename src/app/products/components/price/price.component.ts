import { Component, Input, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'products-price',
  templateUrl: './price.component.html',
  styleUrl: './price.component.css'
})
export class PriceComponent implements OnInit, OnChanges, OnDestroy {

  @Input()
  public price: number = 0;

  public interval$?: Subscription;

  ngOnInit(): void {
    console.log("componente HIJO: ngOnInit");

    this.interval$ = interval(1000).subscribe( value => console.log(value) );
  }

  // Se dispara antes de OnInit, solo funciona si implementamos un @Input
  ngOnChanges(changes: SimpleChanges): void {
    console.log("componente HIJO: ngOnChanges");
    console.log({changes});
  }
  ngOnDestroy(): void {
    console.log("componente HIJO: ngOnDesttroy");
    this.interval$?.unsubscribe();

  }

}
