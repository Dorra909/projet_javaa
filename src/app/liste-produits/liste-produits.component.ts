import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Produit } from '../Entites/Produit.Entites';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-liste-produits',
  templateUrl: './liste-produits.component.html',
  styleUrls: ['./liste-produits.component.css']
})
export class ListeProduitsComponent implements OnInit {
  role:String
  listProduit: Produit[];
 
  constructor(private service:CrudService,private router:Router ) { }


  //supprimer
  deleteProduit(produit: Produit){
    if(confirm("Voulez vous supprimer ce produit avec l'ID " + produit.id + " ?")) {
     
      this.service.deleteProduit(produit.id).subscribe(() => {
        this.router.navigate(['/listproduit']).then(() => {
          window.location.reload()
        })
      })
   
  }
}


  ngOnInit(): void {//
    this.role=localStorage.getItem("role")as string;
    this.service.getProduit().subscribe(produit => {
      this.listProduit = produit
    })
  }



}
