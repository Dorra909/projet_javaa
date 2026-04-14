import { publicDecrypt } from "crypto";
export class Produit{
    constructor(
        public id?:number,
        public nom?:string,
        public image?:string,
        public description?:string,
        public prix?:number,
        public quantite?:number,)
        {

        }
    }