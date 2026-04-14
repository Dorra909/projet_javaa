import { publicDecrypt } from "crypto";
export class Admin{
    constructor(
        public id?:number,
        public prenom?:string,
        public nom?:string,
        public email?:string,
        public mp?:string,
        public role?:string,)
        {

        }
    }