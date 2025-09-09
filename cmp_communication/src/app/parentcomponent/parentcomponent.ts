import { Component } from '@angular/core';
import { Childcomponent } from '../childcomponent/childcomponent';


@Component({
  selector: 'app-parentcomponent',
  imports: [Childcomponent],
  templateUrl: './parentcomponent.html',
  styleUrl: './parentcomponent.css'
})
export class Parentcomponent {
 user={
  name:'Alice',
  age: 30,
 };
 //receiveMessage:string='',
 receiveNotification(message:string){
  console.log("received the msg",message)
 }
}
