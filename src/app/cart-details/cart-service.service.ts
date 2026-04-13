import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartServiceService {

  constructor(private http:HttpClient) { }
  getCartDetails(userId:any){
    // return this.http.get(`http://localhost:3000/carts?userId=${userId}`)
    return this.http.get(`https://ecommercedb-1.onrender.com/carts?userId=${userId}`)
    
  }
}
