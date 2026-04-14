import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AjouterAdminComponent } from './ajouter-admin/ajouter-admin.component';
import { ListeAdminComponent } from './liste-admin/liste-admin.component';
import { AuthAdminComponent } from './auth-admin/auth-admin.component';
import { ListeProduitsComponent } from './liste-produits/liste-produits.component';
import { ListeClientsComponent } from './liste-client/liste-client.component';
import { ListeContactComponent } from './liste-contact/liste-contact.component';
import { AjouterProduitComponent } from './ajouter-produit/ajouter-produit.component';
import { AjouterclientComponent } from './ajouter-client/ajouter-client.component';

import { ModifierAdminComponent } from './modifier-admin/modifier-admin.component';
import { modifierclientComponent } from './modifier-client/modifier-client.component'; // Correction du nom de composant
import { ModifierProduitComponent } from './modifier-produit/modifier-produit.component';

import { MenuComponent } from './menu/menu.component';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { DashboardsComponent } from './dashboards/dashboards.component';
import { ListeReservationComponent } from './liste-reservation/liste-reservation.component';

@NgModule({
  declarations: [
    AppComponent,
    AjouterAdminComponent,
    ListeAdminComponent,
    AuthAdminComponent,
    ListeProduitsComponent,
    ListeClientsComponent,
    ListeContactComponent,
 
    AjouterProduitComponent,
    AjouterclientComponent,
 
    ModifierAdminComponent,
    modifierclientComponent,
  
    ModifierProduitComponent,
 
      MenuComponent,
      HeaderComponent,
      FooterComponent,
      DashboardsComponent,
      ListeReservationComponent,
      
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule, //pour envoyer un formulaire complet
    ReactiveFormsModule,//garder les valeurs provenant de form angular
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
