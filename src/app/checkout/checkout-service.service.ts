import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CheckoutServiceService {

  constructor(private http:HttpClient) { }
  getCartDetails(userId:any){
    return this.http.get(`https://ecommercedb-1.onrender.com/carts?userId=${userId}`)
  }
  myOrder(val:any){
    return this.http.post("https://ecommercedb-1.onrender.com/orders",val)
  }
}
