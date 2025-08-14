
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Data } from '@angular/router';
import { DataService } from '../services/data.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-receiver',
  // standalone: false,
  templateUrl: './receiver.component.html',
  styleUrl: './receiver.component.css'
})
export class ReceiverComponent implements OnInit, OnDestroy {

  receivedMessage: string = '';
  private subscription: Subscription = new Subscription();

  constructor(private dataService: DataService) {}

// ngOnInit(): void{
//   this.receivedMessage = this.dataService.getMessage();
// }

ngOnInit() {
  this.receivedMessage = this.dataService.getMessage();
  this.subscription =this.dataService.getMessageChanged().subscribe((message: string) => { 
    this.receivedMessage = message;
  });

}

ngOnDestroy()  {
  this.subscription.unsubscribe();
}

  }


  // note: here:::

  // ngOnInit() {
//   this.receivedMessage = this.dataService.getMessage();
//   this.subscription = this.dataService.getMessageChanged.subscribe((message: string) => { 
//     this.receivedMessage = message;
//   });

// }

// correcting this from -getMessageChanged  to - 'getMessageChanged()'  helped solved the problem of subscribe-error,,