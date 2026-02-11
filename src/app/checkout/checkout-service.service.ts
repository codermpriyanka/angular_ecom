import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CheckoutServiceService {

  constructor(private http:HttpClient) { }
  getCartDetails(userId:any){
    return this.http.get(`http://localhost:3000/carts?userId=${userId}`)
  }
  myOrder(val:any){
    return this.http.post("http://localhost:3000/orders",val)
  }
}
