import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CrudService } from '../service/crud.service';
import { Client } from '../Entites/Client.Entites'; // Assurez-vous que le chemin d'accès à Client.Entites est correct

@Component({
  selector: 'app-modifier-client',
  templateUrl: './modifier-client.component.html',
  styleUrls: ['./modifier-client.component.css']
})
export class modifierclientComponent implements OnInit {

  messageCommande = ""; // Ajout de l'initialisation de messageCommande avec une chaîne vide
  ClientForm: FormGroup;

  constructor(private service: CrudService, private router: Router, private fb: FormBuilder) {
    let formControls = {
      nom: new FormControl('', [
        Validators.required,
      ]),
      prenom: new FormControl('', [
        Validators.required,
      ]),
      email: new FormControl('', [
        Validators.required,
        Validators.email
      ]),
      tlph: new FormControl('', [
        Validators.required,
      ])
    };
    this.ClientForm = this.fb.group(formControls);
  }

  get nom() { return this.ClientForm.get('nom'); }
  get prenom() { return this.ClientForm.get('prenom'); }
  get email() { return this.ClientForm.get('email'); }
  get tlph() { return this.ClientForm.get('tlph'); }

  addClient() {
    let data = this.ClientForm.value;
    console.log(data);
    let client = new Client( undefined, data.nom,data.email,data.mp,data.tlph);
  
    
    console.log(client);

    if (
      data.nom ===0 ||
      data.prenom===0 ||
      data.email === 0 ||
      data.tlph === 0 ||
      data.mp ===0 ) {
      this.messageCommande = `<div class="alert alert-warning" role="alert">
        Tous les champs sont obligatoires!</div>`;
    } else {
      this.service.addClient(client).subscribe(
        res => {
          console.log(res);
          this.messageCommande = `<div class="alert alert-success" role="alert">
            Client ajouté avec succès!</div>`;
          this.router.navigate(['/listclient']);
        },
        err => {
          console.log(err);
          this.messageCommande = `<div class="alert alert-warning" role="alert">
            Problème de serveur!</div>`;
        }
      );
    }
  }

  ngOnInit(): void {
  }

}
