import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { CrudService } from '../service/crud.service';
import { Chart } from 'chart.js';


@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit, OnDestroy {
  userDetails: any;
  totalContact: number = 0;
  contactAddedAt: Date | null = null;
  intervalId: any;
  contactSubscription: any;
  chart: any;
  timeSinceAdded: string = '';

  constructor(private router: Router, private service: CrudService) {
    this.userDetails = this.service.userDetails();
  }

  ngOnInit(): void {
    this.contactSubscription = this.service.getContact().subscribe((contacts: any[]) => {
      console.log('Contacts:', contacts);

      this.totalContact = contacts.length;
    
      if (contacts.length > 0) {
        // Trouver le contact avec la date d'ajout la plus récente
        const latestContact = contacts.reduce((prev, current) => {
          return new Date(prev.addedAt) > new Date(current.addedAt) ? prev : current;
        });
    
        this.contactAddedAt = new Date(latestContact.addedAt);
        console.log('Date d\'ajout la plus récente:', this.contactAddedAt);
      } else {
        this.contactAddedAt = null;
      }
    
      this.updateTimeSinceAdded();
      this.updatePercentageChart();
    });

    // Mettre à jour l'affichage du temps écoulé toutes les secondes
    this.intervalId = setInterval(() => {
      this.updateTimeSinceAdded();
    }, 1000);
  }

  ngOnDestroy(): void {
    // Nettoyer l'intervalle pour éviter les fuites de mémoire
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }

    // Se désabonner du service pour éviter les fuites de mémoire
    if (this.contactSubscription) {
      this.contactSubscription.unsubscribe();
    }
  }

  updatePercentageChart() {
    const percentageContact = this.totalContact > 0 ? (this.totalContact / 100) : 0;

    this.chart = new Chart('canvas', {
      type: 'pie',
      data: {
        labels: ['Contacts'],
        datasets: [{
          label: 'Pourcentage des contacts',
          data: [percentageContact, 100 - percentageContact],
          backgroundColor: ['#ff8a65', '#cfd8dc'],
          borderColor: ['#ff8a65', '#cfd8dc'],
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
            text: 'Pourcentage des contacts sur la plateforme',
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

  updateTimeSinceAdded() {
    if (this.contactAddedAt) {
      this.timeSinceAdded = formatDistanceToNow(this.contactAddedAt, {
        addSuffix: true,
        locale: undefined
      });
    } else {
      this.timeSinceAdded = 'Aucun contact ajouté récemment';
    }
  }

  logout() {
    console.log("logout");
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}
function formatDistanceToNow(contactAddedAt: Date, arg1: {
  addSuffix: boolean; locale: any; // Localisation française
}): string {
  throw new Error('Function not implemented.');
}

