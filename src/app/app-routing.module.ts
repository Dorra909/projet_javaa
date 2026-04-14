import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AjouterAdminComponent } from './ajouter-admin/ajouter-admin.component';
import { ListeAdminComponent } from './liste-admin/liste-admin.component';
import { AuthAdminComponent } from './auth-admin/auth-admin.component'; // Assurez-vous que ce composant est correctement importé
import { ListeProduitsComponent } from './liste-produits/liste-produits.component';
import { ListeClientsComponent } from './liste-client/liste-client.component';
import { ListeContactComponent } from './liste-contact/liste-contact.component';
import { ListeReservationComponent } from './liste-reservation/liste-reservation.component';
import { ModifierAdminComponent } from './modifier-admin/modifier-admin.component';
import { AjouterProduitComponent } from './ajouter-produit/ajouter-produit.component';
import { modifierclientComponent } from './modifier-client/modifier-client.component';



import { AuthGuard } from './service/Auth.service';
import { DashboardsComponent } from './dashboards/dashboards.component';

const routes: Routes = [
  { path: '', component: AjouterAdminComponent, canActivate:[AuthGuard] },
  { path: 'listAdmin', component: ListeAdminComponent ,canActivate:[AuthGuard]},
  { path: 'authadmin', component: AuthAdminComponent },
  { path:'listproduit', component: ListeProduitsComponent,canActivate:[AuthGuard]},
  { path:'listclient',component: ListeClientsComponent,canActivate:[AuthGuard]},
  { path:'listcontact',component: ListeContactComponent,canActivate:[AuthGuard]},
  { path:'listreservation',component:ListeReservationComponent,canActivate:[AuthGuard]},
  { path:'modifieradmin/:id',component:ModifierAdminComponent,canActivate:[AuthGuard]},//APPEL F LISTE ADMIN
  { path:'ajouterproduit',component:AjouterProduitComponent,canActivate:[AuthGuard]},
  { path: 'modifierclient',component:modifierclientComponent,canActivate:[AuthGuard]},
  {path:'dashboards',component:DashboardsComponent,},
 
  ]

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
