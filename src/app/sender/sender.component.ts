
import { Component } from '@angular/core';
import { Data } from '@angular/router';
import { DataService } from '../services/data.service';


@Component({
  selector: 'app-sender',
  templateUrl: './sender.component.html',
  styleUrl: './sender.component.css',
  // standalone: false
})
export class SenderComponent {

  newMessage: string = '';

  constructor(private dataService: DataService) { }

   sendMessage() {
    //initialize the sender component
    
    //  this.dataService['setMessage'](this.newMessage);
      this.dataService.setMessage(this.newMessage);
      this.newMessage= '';
   
}


}
