import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-fav',
  imports: [],
  templateUrl: './fav.component.html',
  styleUrl: './fav.component.css'
})
export class FavComponent implements OnInit{
  ngOnInit() {
   
  }

  isFav: boolean = true;

  onClick(){
    this.isFav=!this.isFav;
  }
}
