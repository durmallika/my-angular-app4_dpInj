import { NgModule, ɵgetDirectives } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
// import { UserCardComponent } from './user-card/user-card.component';
// import { UserCard2Component } from './user-card2/user-card2.component';
import { DataBindingComponent } from './data-binding/data-binding.component';
import { FormsModule } from '@angular/forms';
import { DirectivesComponent } from './directives/directives.component';
import { StudentProfileComponent } from './student-profile/student-profile.component';
import { RoutingggComponent } from './routinggg/routinggg.component';
import { SenderComponent } from './sender/sender.component';
import { ReceiverComponent } from './receiver/receiver.component';
// import { RoutingComponent } from './routinggg/routing.component';

@NgModule({
  declarations: [
    AppComponent,
    // UserCardComponent,
    // UserCard2Component,
    DataBindingComponent,
    DirectivesComponent,
    StudentProfileComponent,
    RoutingggComponent,
    SenderComponent,
    ReceiverComponent
  
  ],

  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
