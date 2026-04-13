import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MyOrderServiceService {

  constructor(private http:HttpClient) { }

  myOrder(userId:any){
    return this.http.get(`https://ecommercedb-1.onrender.com/orders?userId=${userId}`)
  }
  cancelOrder(orderid:any){
    return this.http.delete(`https://ecommercedb-1.onrender.com/orders/${orderid}`)
  }

}

