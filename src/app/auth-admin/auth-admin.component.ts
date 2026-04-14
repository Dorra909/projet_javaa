import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Admin } from '../Entites/Admin.Entites';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-auth-admin',
  templateUrl: './auth-admin.component.html',
  styleUrls: ['./auth-admin.component.css']
})
export class AuthAdminComponent implements OnInit {
  messageCommande=""
  loginForm: FormGroup
  constructor(
    private fb: FormBuilder,
    private service:CrudService,
    private router:Router,
  ) { 
    let formControls = {
      email: new FormControl('',[
        Validators.required,
        Validators.email
        
      ]),
      mp: new FormControl('',[
        Validators.required,
       
      ])
    }

    this.loginForm = this.fb.group(formControls)
  }

  get email() { return this.loginForm.get('email') }
  get mp() { return this.loginForm.get('mp') }
  ngOnInit(): void { 
  }

  login() {
    let data = this.loginForm.value;
    console.log(data);
    let admin = new Admin(null,null,null,data.email,data.mp,null);
    console.log(admin);
    if (
  
      data.email == 0 ||
      data.mp == 0
    )
    {
         this.messageCommande =`<div class="alert alert-warning" role="alert">
       Probléme de Serveur!!!! </div>`
    } else {
  
      this.service.loginAdmin(admin).subscribe(
        res=>{
          console.log(res);
          let token = res.token; //HNEE KOTLOU WIN STOCK
          localStorage.setItem("myToken",res.token);
          localStorage.setItem("role",res.role);
          this.router.navigate(['/dashboards']).then(()=>window.location.reload());
      },
       
        err=>{
          console.log(err);
            this.messageCommande =`<div class="alert alert-warning" role="alert">
       Probléme de Serveur!!!! </div>`
          
        }
      )
      
    }
    }
}
//NORBTOU ANGULAR B SPRINGBOOT BEL HTTP ELLI F SERVICE