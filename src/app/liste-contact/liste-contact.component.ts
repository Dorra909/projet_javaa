import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Contact } from '../Entites/Contact.Entites';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-liste-contact',
  templateUrl: './liste-contact.component.html',
  styleUrls: ['./liste-contact.component.css']
})
export class ListeContactComponent implements OnInit {
  
  listContact: Contact[];
 
  constructor(private service: CrudService, private router: Router) { }

  // Supprimer un contact
  deleteContact(contact: Contact){
    if(confirm("Voulez-vous supprimer ce contact avec l'ID " + contact.id + " ?")) {
      this.service.deleteContact(contact.id).subscribe(() => {
        this.router.navigate(['/listclient']).then(() => {
          window.location.reload();
        });
      });
    }
  }

  ngOnInit(): void {
  
    this.service.getContact().subscribe(contact => {
      this.listContact = contact;
    });
  }
}

