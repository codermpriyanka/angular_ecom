import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MyOrderServiceService {

  constructor(private http:HttpClient) { }

  myOrder(userId:any){
    return this.http.get(`http://localhost:3000/orders?userId=${userId}`)
  }
  cancelOrder(orderid:any){
    return this.http.delete(`http://localhost:3000/orders/${orderid}`)
  }

}

