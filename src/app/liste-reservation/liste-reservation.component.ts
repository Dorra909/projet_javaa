import { Component, OnInit } from '@angular/core';
import { CrudService } from '../service/crud.service';
import { Router } from '@angular/router';
import { Reservation } from '../Entites/Reservation.Entites';
import { HttpClient } from '@angular/common/http';


@Component({
  selector: 'app-liste-reservation',
  templateUrl: './liste-reservation.component.html',
  styleUrls: ['./liste-reservation.component.css']
})
export class ListeReservationComponent implements OnInit {
  listReservation: Reservation[];
reservation: any;
 
  constructor(private service:CrudService,private router:Router , private http: HttpClient ) { }


  ngOnInit(): void {
    this.service.getReservation().subscribe((data: Reservation[]) => {
      console.log(data);
      this.listReservation = data;
    });
  }
  



}
