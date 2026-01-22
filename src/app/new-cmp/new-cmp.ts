import { Component } from '@angular/core';
import { Myservice } from '../myservice';

@Component({
  selector: 'app-new-cmp',
  imports: [],
  templateUrl: './new-cmp.html',
  styleUrl: './new-cmp.css',
})
export class NewCmp {
  newComponent = "Entered in new component!"
  todaydate;
  componentproperty;
  constructor(private myservice: Myservice) {
      this.todaydate = this.myservice.showTodayDate();
      this.myservice.serviceproperty = "Component Created";
      this.componentproperty = this.myservice.serviceproperty;
  }
}
