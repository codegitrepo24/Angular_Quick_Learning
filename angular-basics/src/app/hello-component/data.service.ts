import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DataService {
private items : string[] = ['Angular', 'React', 'Vue'];

getItems(){
  return this.items;
}
 
addItems(item:string){
this.items.push(item);  
}
}
