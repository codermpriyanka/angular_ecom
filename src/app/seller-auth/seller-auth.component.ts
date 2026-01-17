import { Component, OnInit } from '@angular/core';
import { SellerService } from '../services/seller.service';
import { Router } from '@angular/router';
import { logIn, SignUp } from '../sign-up';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-seller-auth',
  templateUrl: './seller-auth.component.html',
  styleUrls: ['./seller-auth.component.css']
})
export class SellerAuthComponent implements OnInit {
  mobileNumber:any;
  emailId:any;
  crpassword:any;
  copassword:any;
  signUp:boolean=false;
  logemailId:any;
  loginpassword:any;
  wrongCred:boolean=false;
  selsignSucccessModal:boolean=false;

  constructor(private seller:SellerService,private router:Router) { }

  ngOnInit() {
  }
//Function for only mobil
  allowOnlyDigits(event: KeyboardEvent) {
    const char = event.key;
    if (!/^[0-9]$/.test(char)) {
      event.preventDefault();   // stops alphabet & symbols
    }
  }

  //service call for signup
  submitSellerForm(form:NgForm){
    const signUpData:SignUp=form.value
    this.seller.sellerSignup(signUpData).subscribe((res)=>{
      console.log(res)
      if(res){
        localStorage.setItem('auth',JSON.stringify(res))
        // this.router.navigate(['seller-dashboard'])
        this.selsignSucccessModal=true;
        console.log(this.selsignSucccessModal ,"modal boolean value")
      }
    });
  }

  //functionto close signup modal

  closeSignupModal(){
    this.selsignSucccessModal=false;
  }

//function for loginForm
forLogin(){
  this.signUp=true;
}
//function for signup
forsignUp(){
  this.signUp=false;
  }

 //function for seller login
  loginFormSubmit(form:NgForm){
  const loginData:logIn=form.value;
  console.log(loginData,"rr")
  this.seller.sellerLogin(loginData).subscribe((res:any[])=>{
  console.log(res)
  if(!res || res.length === 0){
   this.wrongCred=true;
   return
  }
  localStorage.setItem('auth',JSON.stringify(res))
  localStorage.setItem('seller',JSON.stringify(res[0].emailId))
  localStorage.setItem('name',JSON.stringify(res[0].firstName))
  this.router.navigate(['seller-dashboard'])
 
  })
    }

    login(){
      this.signUp=true;
      this.selsignSucccessModal=false;
    }

}

