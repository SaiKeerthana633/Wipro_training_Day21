import { Component } from '@angular/core';
import { Input,Output,EventEmitter} from '@angular/core';
import { Parentcomponent } from '../parentcomponent/parentcomponent';

@Component({
  selector: 'app-childcomponent',
  imports: [],
  templateUrl: './childcomponent.html',
  styleUrl: './childcomponent.css'
})
export class Childcomponent {
 @Input() userData:any;
 
ngOnInit(){
  if(!this.userData){
    console.error("no user data provided!");
  }
}
@Output() notifyParent:EventEmitter<string>=new EventEmitter<string>();
sendNotification(){
  const message="hello parent this is your child";
  this.notifyParent.emit(message);
  console.log("message sent to parent",message)
}

}
