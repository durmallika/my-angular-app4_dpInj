

import { Component, OnInit } from '@angular/core';
import { LoggerService } from './services/logger.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
  // interface OnInit
export class AppComponent implements OnInit{

  // call a service- LoggerService

constructor(private logger:LoggerService) {

  this.logger.log('App component initialized')
}

  ngOnInit(): void {

    // throw new Error('Method not implemented.');
    this.logger.log('This is the APP Component')

  }
  title = 'my-angular-app4_dpInj';
}
