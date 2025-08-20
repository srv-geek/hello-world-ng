import { Component, OnInit } from '@angular/core';
import { AuthorService } from '../author.service';

@Component({
  selector: 'app-authors',
  imports: [],
  templateUrl: './authors.component.html',
  styleUrl: './authors.component.css'
})
export class AuthorsComponent implements OnInit{
  ngOnInit(){
    
  }
  authors:any;

  constructor(private service: AuthorService){
    this.authors = this.service.getAuthor();
  }

}
