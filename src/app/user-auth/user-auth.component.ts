import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, MinLengthValidator, Validators } from '@angular/forms';
import {UserServiceService} from './user-service.service'
import { BehaviorSubject } from 'rxjs/internal/BehaviorSubject';
import { Router } from '@angular/router';
import { RegexValidatorServiceService } from '../shared/regex-validator/regex-validator-service.service';
import { ProductserviceService } from '../product-details/productservice.service'
@Component({
  selector: 'app-user-auth',
  templateUrl: './user-auth.component.html',
  styleUrls: ['./user-auth.component.css']
})
export class UserAuthComponent implements OnInit {
userSignupForm:FormGroup;
userloginForm:FormGroup;
invalidCondition:boolean=false;
userLogin:boolean=false;
userSignupData:any
userLogindata:any
userSignupArray:any[]=[]
loginValid:boolean=false;
localCartDetail:any[]=[]
sucessMsg=new BehaviorSubject({})
  constructor(private UserServiceService:UserServiceService,private router:Router,private regexService:RegexValidatorServiceService,private ProductserviceService:ProductserviceService) { }

  ngOnInit() {
   this.userSignupForm=new FormGroup({
    firstName:new FormControl('',[Validators.required,Validators.pattern(this.regexService.Name)]),
    lastName:new FormControl('',[Validators.required,Validators.pattern(this.regexService.Name)]),
    mobileNumber:new FormControl('',[Validators.required,Validators.pattern(this.regexService.Mobile_10_digit)]),
    emailId:new FormControl('',[Validators.required,Validators.pattern(this.regexService.Email)]),
    password:new FormControl('',[Validators.required,Validators.minLength(8),Validators.pattern(this.regexService.Password)]),
    confirmPassword:new FormControl('',[Validators.required])
   })
   this.userloginForm=new FormGroup({
    loginMailid:new FormControl('',[Validators.required,Validators.pattern(this.regexService.Email)]),
    loginPassword:new FormControl('',Validators.required)
   })

   //to prevent navigation of signup page after signup

   this.UserServiceService.userAuthReload();
   this.signupUserData()
  }
  signupUserData(){
    this.UserServiceService.userSignupDatas().subscribe((res:any)=>{
      this.userSignupArray=res
      console.log(res, "user signup array")
    })
  }
  submitUserSignup(){
    console.log(this.userSignupForm.value)
    this.UserServiceService.userSignup(this.userSignupForm.value).subscribe((res)=>{
      this.userSignupData=res
      console.log(this.userSignupData ,"usersignup data")
      localStorage.setItem("userFirstName",JSON.stringify(this.userSignupData.firstName))
    if(res){
      this.router.navigate(['/'])
    }
    })
  }
  submitUserLoginForm(){
    console.log(this.userloginForm.value,"login value")
    const payload={
      "emailId":this.userloginForm.value.loginMailid,
      "confirmPassword":this.userloginForm.get("loginPassword").value
    }
    console.log(payload)
    this.UserServiceService.userLogin(payload).subscribe((res)=>{
      this.userLogindata=res;
      console.log(this.userLogindata ,"loginData")
      localStorage.setItem("user",JSON.stringify(this.userLogindata[0].firstName))
      localStorage.setItem("loggedinUser",JSON.stringify( this.userLogindata))
      localStorage.setItem('auth',JSON.stringify(res))
      if(res){
this.router.navigate(['/'])
this.localToRemoteCart()
      }
    })
    this.validateUserMailId()
  }
  localToRemoteCart(){
    this.localCartDetail=JSON.parse(localStorage.getItem("localCart"))
    let userDetails=localStorage.getItem("loggedinUser")
    let userId=JSON.parse(userDetails)[0].id
    if(this.localCartDetail){
      this.localCartDetail.forEach((product:any,index)=>{
        let cartDetails={
          "productName":product.productName,
          "productCategory":product.productCategory,
          "productDesc":product.prouctDesc,
          "productImage":product.productImage,
          "productPrice":product.productPrice,
          "quantity":product.quantity,
          userId,
          "productId":product.id,

        }
        console.log(cartDetails ,"cartDetails after loggedin")
        // delete cartDetails.id
setTimeout(()=>{
  this.ProductserviceService.postCartItems(cartDetails).subscribe((res)=>{
    console.log(res)
    if(res){
      console.warn("item stored")
    }
  })
  if(this.localCartDetail.length== index+1){
    localStorage.removeItem("localCart")
  }
})    
      })
    }
   //to store the products in cart service as per userid
   setTimeout(()=>{
this.ProductserviceService.getCartList(userId)
   },500)
  }
  validateUserMailId(){
    let loginMailid=this.userloginForm.get("loginMailid").value
    let loginpassword=this.userloginForm.get("loginPassword").value
    const userFound=this.userSignupArray.find((user)=>{
     return user.emailId==loginMailid && user.confirmPassword==loginpassword
    })
    console.log(userFound,"userFound")
    if(userFound){
      this.loginValid=false;
    }else{
      this.loginValid=true;
    }
console.log(this.loginValid)
     }
  loinUserForm(){
    this.userLogin=true;
  }
  signUpForm(){
    this.userLogin=false;
  }
}
