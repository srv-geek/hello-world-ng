import { Component } from '@angular/core';
import { FormsModule, NgModel } from '@angular/forms';
@Component({
  selector: 'app-tdform',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './tdform.component.html',
  styleUrl: './tdform.component.css'
})
export class TDFormComponent {

  log(x:NgModel){
    console.log(x);
  }
}
