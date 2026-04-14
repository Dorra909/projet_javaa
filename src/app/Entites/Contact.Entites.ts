import { publicDecrypt } from "crypto";
export class Contact{
    constructor(
        public id?:number,
        public nom?:string,
        public email?:string,
        public tlph?:string,
        public sujet?:string,
        public msg?:string)        {

        }
    }