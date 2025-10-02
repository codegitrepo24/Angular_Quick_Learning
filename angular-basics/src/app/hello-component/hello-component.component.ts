import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-hello-component',
  templateUrl: './hello-component.component.html',
  styleUrls: ['./hello-component.component.css']
})
export class HelloComponentComponent implements OnInit {

  title = "Angular Crash Course";
  count = 0;

  constructor() { }
  
  ngOnInit(): void {
  }
  increment(){
    console.log("Increment count:")
    this.count++;
  }
  decrement(){this.count--;
    
  }

  showList: boolean = true;
  fruits: string[] = ['Apple', 'Banana', 'Mango' ];


  toggleList(){
    console.log("Before:", this.showList);
    this.showList = !this.showList;
    console.log("After:", this.showList);
  }
  
}
