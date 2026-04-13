import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { sellerProd } from '../sign-up';

@Injectable({
  providedIn: 'root'
})
export class SellerProductService {

  constructor(private http:HttpClient) { }

  subSellerProduct(data:any){
return this.http.post('https://ecommercedb-1.onrender.com/products',data)
  }
  productList(){
    return this.http.get<sellerProd[]>('https://ecommercedb-1.onrender.com/products')
  }
  deleteProduct(id:any){
    return this.http.delete(`https://ecommercedb-1.onrender.com/products/${id}`)
  }

  trendyProducts(){
    return this.http.get('https://ecommercedb-1.onrender.com/products?_limit=8')
  }
    trendySearchProducts(query:string){
    return this.http.get(`https://ecommercedb-1.onrender.com/products?q=${query}`)
  }
}
