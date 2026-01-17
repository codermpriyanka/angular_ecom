import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { sellerProd } from '../sign-up';

@Injectable({
  providedIn: 'root'
})
export class SellerProductService {

  constructor(private http:HttpClient) { }

  subSellerProduct(data:any){
return this.http.post('http://localhost:3000/products',data)
  }
  productList(){
    return this.http.get<sellerProd[]>('http://localhost:3000/products')
  }
  deleteProduct(id:any){
    return this.http.delete(`http://localhost:3000/products/${id}`)
  }

  trendyProducts(){
    return this.http.get('http://localhost:3000/products?_limit=8')
  }
    trendySearchProducts(query:string){
    return this.http.get(`http://localhost:3000/products?q=${query}`)
  }
}
