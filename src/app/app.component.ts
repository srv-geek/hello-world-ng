import { Component } from '@angular/core';
import { AuthorsComponent } from './authors/authors.component';
import { FormsModule } from '@angular/forms';
import { FavComponent } from './fav/fav.component';
import { LikesComponent } from './likes/likes.component';
import { TDFormComponent } from './tdform/tdform.component';
import { ReactFormComponent } from './react-form/react-form.component';

@Component({
  selector: 'app-root',
  imports: [FormsModule, ReactFormComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  // isActive = false;
  // onKeyUp(){
  //   console.log("Enter was pressed!");
  // }

  // email:string = "me@example.com";

  // onKeyClick(){
  //   console.log(this.email)
  // }

  // onKeyPress(event:Event){
  //   const input = event.target as HTMLInputElement;
  //   console.log(input.value);
  // }
}
