import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductserviceService {

  constructor(private http:HttpClient) { }

  getProductsApi(id:string){
    return this.http.get(`http://localhost:3000/products/${id}`)
  }
}
