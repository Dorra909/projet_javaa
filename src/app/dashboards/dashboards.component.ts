import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CrudService } from '../service/crud.service';
import { Chart, registerables } from 'chart.js';



@Component({
  selector: 'app-dashboards',
  templateUrl: './dashboards.component.html',
  styleUrls: ['./dashboards.component.css']
})
export class DashboardsComponent implements OnInit {

  userDetails: any;
  totalAdmin: number = 0;
  totalClient: number = 0;
  totalProduit: number = 0;
  totalReservation: number = 0;
  chart: any = [];

  myGroup: FormGroup;

  constructor(private router: Router, private service: CrudService) {
   // this.userDetails = this.service.userDetails();
    this.myGroup = new FormGroup({
      firstName: new FormControl() // Initialize FormControl
    });
    Chart.register(...registerables); // Register Chart.js components
  }

  ngOnInit(): void {
    
    this.service.getAdmins().subscribe(admin => {
      this.totalAdmin = admin.length
    });
 
    this.service.getClient().subscribe(client => {
      this.totalClient = client.length
    });
    this.service.getProduit().subscribe(coach => {
      this.totalProduit = coach.length
    });
    this.service.getReservation().subscribe(coach => {
      this.totalReservation = coach.length
    });
    // Fetch data and initialize charts

  }



  updatePercentageChart() {
    const totalUsers = this.totalClient + this.totalProduit + this.totalAdmin + this.totalReservation;
    const percentageClients = (this.totalClient / totalUsers) * 100;
    const percentageAdmins = (this.totalAdmin / totalUsers) * 100;
    const percentageProduit = (this.totalProduit / totalUsers) * 100;
    const percentageReservation = (this.totalReservation / totalUsers) * 100; // Correction

    const percentageChart = new Chart('percentageCanvas', {
      type: 'doughnut',  // Changement de 'pie' à 'doughnut'
      data: {
        labels: ["Clients", "Admins", "Produits", "Réservations"],
        datasets: [{
          label: 'Pourcentage des utilisateurs',
          data: [percentageClients, percentageAdmins, percentageProduit, percentageReservation],
          backgroundColor: ['#ff8a65', '#4bc0c0', '#8B65D2', '#ffd700'],
          borderColor: ['#ff8a65', '#4bc0c0', '#8B65D2', '#ffd700'],
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              font: {
                family: 'Arial',
                size: 14
              }
            }
          },
          title: {
            display: true,
            text: 'Pourcentage des utilisateurs sur la plateforme',
            font: {
              family: 'Arial',
              size: 18,
              weight: 'bold'
            }
          }
        },
        layout: {
          padding: {
            left: 20,
            right: 20,
            top: 20,
            bottom: 20
          }
        }
      }
    });
}


 

}
