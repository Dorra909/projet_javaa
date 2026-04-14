import { publicDecrypt } from "crypto";
export class Client{
    constructor(
        public id?:number,
        public prenom?:string,
        public nom?:string,
        public email?:string,
        public mp?:string,
        public tlph?:string,
        public etat?:boolean,
        )
        {

        }
    }