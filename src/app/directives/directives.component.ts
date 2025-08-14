import { Component } from '@angular/core';

@Component({
  selector: 'app-directives',
  templateUrl: './directives.component.html',
  styleUrl: './directives.component.css'
})
export class DirectivesComponent {

  //Structural Directives
  //*ngIf
  active = true;

//*ngFor
fruits = ['Apple', 'Banana','Cherry','Date']
clothes = ['shirt', 'pant', 'shoes','t-shirt']

//*ngSwitch
// role = 'admin';
role = '';

//Attribute Directives
  //[ngClass] 
// isActive = true;  this only, didnot work quite with the [ngClass] in the directives.compo.html file, so we have to write a new example:
// right here, we r defining a method toggleStatus() , this.active is a variable, 

isactive=true;

  toggleStatus() {
    this.isactive = !this.isactive;

  }


}


// Note:what is variables:: that is where we store datatype and the Property.
// Basically, variables r the container for storing or saving our information, in terms of property or datatypes as shown in ,
// so, basically we can define our variable 'active' here inside the class DirectivesComponent{}, suppose active and we can pass the boolean. (true/false).
//& once the value is true, as we have passed here, we have to mentioned it in ui. that is in : 'directive.html'file.

