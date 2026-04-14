import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Admin } from '../Entites/Admin.Entites'; // Assurez-vous d'importer correctement Admin depuis le bon chemin
import { Observable } from 'rxjs';
import { Produit } from '../Entites/Produit.Entites';
import { Client } from '../Entites/Client.Entites';
import { Contact } from '../Entites/Contact.Entites';

import { JwtHelperService } from '@auth0/angular-jwt';
import { Reservation } from '../Entites/Reservation.Entites';

@Injectable({
  providedIn: 'root'
})
export class CrudService {


  
  apiUrl="http://localhost:8081/api"
  loginUserUrl="http://localhost:8081/api/admin/login"

  helper=new JwtHelperService();
  constructor(private http: HttpClient) {}

  addAdmin(admin: Admin): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/admin`, admin);
  }

  deleteAdmin(id: number): Observable<any> {
    const url = `${this.apiUrl}/admin/${id}`;
    return this.http.delete(url);
  }

  getAdmins(): Observable<Admin[]> {//observable affichage liste
    return this.http.get<Admin[]>(`${this.apiUrl}/admin`);//admin m rstcntr //ts crud html
  }

  getReservation(): Observable<Reservation[]> {//observable affichage liste
    return this.http.get<Reservation[]>(`${this.apiUrl}/commande`);//admin m rstcntr //ts crud html
  }


  addProduit(produit: Produit): Observable<any> {
    return this.http.post<any>(this.apiUrl +"/Produit", produit);
  }

  deleteProduit(id: number): Observable<any> {
    const url = `${this.apiUrl}/Produit/${id}`;
    return this.http.delete(url);
  }

  getProduit(): Observable<Produit[]> {
    return this.http.get<Produit[]>(`${this.apiUrl}/Produit`);
  }


  addClient(client: Client): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/client`, client);
  }
  
  deleteClient(id: number): Observable<any> {
    const url = `${this.apiUrl}/client/${id}`;
    return this.http.delete(url);
  }
  
  getClient(): Observable<Client[]> {
    return this.http.get<Client[]>(`${this.apiUrl}/client`);
  }


  addContact(contact:Contact): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/contact`, contact);
  }
  
  deleteContact(id: number): Observable<any> {
    const url = `${this.apiUrl}/contact/${id}`;
    return this.http.delete(url);
  }
  
  getContact(): Observable<Contact[]> {
    return this.http.get<Contact[]>(`${this.apiUrl}/contact`);
  }

 

  loginAdmin(admin:Admin){
    return this.http.post<any>(this.loginUserUrl, admin);
  }


  updateAdmin(id:number,admin: Admin) {
    const url = `${this.apiUrl+"/admin"}/${id}`
    return this.http.put<any>(url,admin)  //alt gr 7 lel accent maawja besh yaakra var //ANY NAJM NBADEL
  }


 

  findAdminById(id : number): Observable<Admin> {//AFFICHER LE RESULTAT M ENTIT2 ELLI KOTLOU ALRHA/OBSERVABLE
    const url = `${this.apiUrl + "/admin"}/${id}`
    return this.http.get<Admin>(url)
  }
  

  isLoggedIn(){

    let token = localStorage.getItem("myToken"); 

    if (token) {
      return true ;
    } else {
      return false;
    }
  }


  userDetails(){
    let token:any=localStorage.getItem('myToken');
    let decodeToken= this.helper.decodeToken(token);
     return decodeToken.data;
   }

   getUserInfo()
{
  var token = localStorage.getItem("myToken");
  const helper = new JwtHelperService();

  const decodedToken = helper.decodeToken(token);
   
  // Other functions
  const expirationDate = helper.getTokenExpirationDate(token);
  const isExpired = helper.isTokenExpired(token);
  //var decoded:any = jwt_decode(token);
  var decoded:any
  return decodedToken?.data
}
  
}

