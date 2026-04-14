import { Component, OnInit } from '@angular/core';
import { CrudService } from '../service/crud.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent implements OnInit {
  userDetails:any
  

  constructor(private router:Router,private service:CrudService) { 
    this.userDetails = this.service.userDetails();
  }

  ngOnInit(): void {
  }


}
