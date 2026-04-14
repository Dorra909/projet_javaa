import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CrudService } from '../service/crud.service';
import { Produit } from '../Entites/Produit.Entites'; 

@Component({
  selector: 'app-modifier-produit',
  templateUrl: './modifier-produit.component.html',
  styleUrls: ['./modifier-produit.component.css']
})
export class ModifierProduitComponent implements OnInit {

  messageCommande = ""; // Ajout de l'initialisation de messageCommande avec une chaîne vide
  ProduitForm: FormGroup;

  constructor(private service: CrudService, private router: Router, private fb: FormBuilder) {
    let formControls = {
      nom: new FormControl('', [
        Validators.required,
      ]),
      image: new FormControl('', [
        Validators.required,
      ]),
      description: new FormControl('', [
        Validators.required,
        Validators.email
      ]),
      prix: new FormControl('', [
        Validators.required,
      ]),
      quantite: new FormControl('', [
        Validators.required,])
    };
    this.ProduitForm = this.fb.group(formControls);
  }

  get nom() { return this.ProduitForm.get('nom'); }
  get image() { return this.ProduitForm.get('image'); }
  get description() { return this.ProduitForm.get('description'); }
  get prix() { return this.ProduitForm.get('prix'); }
  get quantite() { return this.ProduitForm.get('quantite'); }

  addProduit() {
    let data = this.ProduitForm.value;
    console.log(data);
    let produit = new Produit( undefined, data.nom,data.image,data.description,data.prix,data.quantite);
  
    
    console.log(produit);

    if (
      data.nom ===0 ||
      data.image===0 ||
      data.description === 0 ||
      data.prix === 0 ||
      data.quantite ===0 ) {
      this.messageCommande = `<div class="alert alert-warning" role="alert">
        Tous les champs sont obligatoires!</div>`;
    } else {
      this.service.addProduit(produit).subscribe(
        res => {
          console.log(res);
          this.messageCommande = `<div class="alert alert-success" role="alert">
            Produit ajouté avec succès!</div>`;
          this.router.navigate(['/listproduit']);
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

