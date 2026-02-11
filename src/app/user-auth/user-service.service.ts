import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class UserServiceService {

  constructor(private http:HttpClient,private router:Router) { }
  userSignupDatas(){
    return this.http.get('http://localhost:3000/users')
  }
  userSignup(userSignupData:any){
    return this.http.post('http://localhost:3000/users',userSignupData)
  }
  userAuthReload(){
    if(localStorage.getItem("userFirstName")){
    this.router.navigate(['/'])
  }
}
userLogin(data:any){
  return this.http.get(`http://localhost:3000/users?emailId=${data.emailId}&confirmPassword=${data.confirmPassword}`)
}
}
