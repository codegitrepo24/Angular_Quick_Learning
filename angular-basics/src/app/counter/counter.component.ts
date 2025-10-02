import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-counter',
  templateUrl: './counter.component.html',
  styleUrls: ['./counter.component.css']
})
export class CounterComponent implements OnInit {

  @Input() count: number = 0;

  @Output() countChange = new EventEmitter<number>();

  increment() {
    this.countChange.emit(this.count + 1);
  }

  decrement() {
    this.countChange.emit(this.count - 1);
  }

  constructor() { }

  ngOnInit(){
    console.log("Initial count from parent:", this.count);
  }

}
