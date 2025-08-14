import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  messageChanged: any;

  // constructor() { }

private message: string = '';
private messageSubject = new BehaviorSubject<string>('');
 
  setMessage(newMessage: string) {
    this.message = newMessage;
    this.messageSubject.next(newMessage);
  }

  getMessage(): string {
    return this.message;
  }

  getMessageChanged() {
    return this.messageSubject.asObservable();
  }

  

}
