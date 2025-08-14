import { Component } from '@angular/core';

@Component({
  selector: 'app-student-profile',
  templateUrl: './student-profile.component.html',
  styleUrl: './student-profile.component.css'
})
export class StudentProfileComponent {

 // title:string = 'DataBinding -of student info';
 
 name: string = "Student name and age- to- Data Binding";
 // sshh: string = '{{}}';
 soso = '{{}}';

// property binding (done)
// profilepic= '...assets/images/student-1.jpg';
// /Users/mali/angular_2025projects/my-angular-app2/public/assests/images/student-1.jpeg
// profilepic= '/Users/mali/angular_2025projects/my-angular-app2/public/assests/images/student-1.jpeg';
profilepic= '.../src/assets/images/student-1.jpeg';
// profilepic2='public/assests/images/profilepC.jpg'

// profilepicStu1= '/Users/mali/angular_2025projects/my-angular-app2/src/public/assets/images/student-2.jpeg';


// profilepic2 = '...public/assets/images/profilepic2.jpg';

studentPic= '/Users/mali/angular_2025projects/my-angular-app2/src/assets/images/student-2.jpeg';

// this one works//this one is drawn from copy-address/src
profilepicStu = 'https://t3.ftcdn.net/jpg/02/70/15/08/240_F_270150870_rLV4841aTj80JthtJpZm3LyxuDdEUEpB.jpg';


//Event Binding
isEnrolled = 0;
increment() {
 this.isEnrolled++
}

//Two-Way Binding
studentName = 'michel'

// Structural Directives
  // *ngIf
  active:boolean = true;
  // // *ngFor   ---create obj
 // student= ['name', 'age', 'isEnrolled', 'marks','profilepic'];

//*ngFor
subjects = ['science', 'math', 'english', 'social', 'history']

  // *ngSwitch
  studentMarks = 'A';
  
  // Attribute Directives
  // [ngClass]
  pass = true;
  
  toggleStatus() {
    this.pass = !this.pass;
  }
}




