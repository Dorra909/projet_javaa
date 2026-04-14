import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Client } from '../Entites/Client.Entites';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-liste-produits',
  templateUrl: './liste-client.component.html',
  styleUrls: ['./liste-client.component.css']
})
export class ListeClientsComponent implements OnInit {
  role: string;
  listClient: Client[];
 
  constructor(private service: CrudService, private router: Router) { }

  // Supprimer un client
  deleteClient (client: Client){
    if(confirm("Voulez-vous supprimer ce client avec l'ID " + client.id + " ?")) {
      this.service.deleteClient(client.id).subscribe(() => {
        this.router.navigate(['/listclient']).then(() => {
          window.location.reload();
        });
      });
    }
  }

  ngOnInit(): void {
    this.role = localStorage.getItem("role") as string;
    this.service.getClient().subscribe(clients => {
      this.listClient = clients;
    });
  }
}
