import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { logIn, SignUp } from "../sign-up";

@Injectable({
  providedIn: "root",
})
export class SellerService {
  constructor(private http: HttpClient) {}
  // seller signup api
  sellerSignup(data: SignUp) {
    // return this.http.post("http://localhost:3000/seller", data);
    return this.http.post("https://ecommercedb-1.onrender.com/seller", data);
  }

  //sellerLoginAPI
  sellerLogin(data: logIn) {
    return this.http.get(
      // `http://localhost:3000/seller?emailId=${data.logemailId}&copassword=${data.loginpassword}`
       `https://ecommercedb-1.onrender.com/seller?emailId=${data.logemailId}&copassword=${data.loginpassword}`
    );
  }
}
