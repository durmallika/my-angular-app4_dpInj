
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LoggerService {

  constructor() { }

  // log a message
  log(message: string) {
      console.log(message)

  }

}
