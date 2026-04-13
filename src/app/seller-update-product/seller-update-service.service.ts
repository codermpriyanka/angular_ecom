import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SellerUpdateServiceService {

  constructor(private http:HttpClient) { }
  
  getApi(id:string){
    // return this.http.get(`http://localhost:3000/products/${id}`)
    return this.http.get(`https://ecommercedb-1.onrender.com/products/${id}`)
    
  }
  updateSellerProduct(product:any){
    // return this.http.put(`http://localhost:3000/products/${product.id}`,product)
    return this.http.put(`https://ecommercedb-1.onrender.com/products/${product.id}`,product)
  }

}

