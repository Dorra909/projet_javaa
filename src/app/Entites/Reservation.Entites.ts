import { Client } from "./Client.Entites";
import { Produit } from "./Produit.Entites";

export class Reservation{
    constructor(
        public id?:number,
        public produit?:Produit,
        public client?:Client
    


    )   
        {

        }
    }