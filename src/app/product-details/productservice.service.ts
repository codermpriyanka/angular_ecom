import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { EventEmitter } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductserviceService {
  cartItemLength=new EventEmitter<any>()
  constructor(private http:HttpClient) { }

  getProductsApi(id:string){
    // return this.http.get(`https://ecommercedb-1.onrender.com/products/${id}`)
    return this.http.get(`https://ecommercedb-1.onrender.com/products/${id}`)
  }
  getCartItem(data:any){
let cartData=[]
let localCart=localStorage.getItem("localCart")
if(!localCart){
  cartData=[data]
  localStorage.setItem("localCart",JSON.stringify(cartData))
  this.cartItemLength.emit([data]) //this is sending data to hedaer to show cart count
} else{
  cartData=JSON.parse(localCart)
  cartData.push(data)
  localStorage.setItem("localCart",JSON.stringify(cartData))
}
this.cartItemLength.emit(cartData)
console.log("localCart")
  }
removeCartData(productId:number){
  console.log("product Id",productId)
  let localCart =localStorage.getItem("localCart")
  if(localCart){
    let items=JSON.parse(localCart)
    items=items.filter(item=>
     item.id!==productId)
    localStorage.setItem("localCart",JSON.stringify(items))
    this.cartItemLength.emit(items)
  }
}
postCartItems(cartData){
  // return this.http.post('https://ecommercedb-1.onrender.com/carts',cartData)
  return this.http.post('https://ecommercedb-1.onrender.com/carts',cartData)
}
// to access the cart details in different system we are doing this after saving in local storage
getCartList(userId){
  return this.http.get(`https://ecommercedb-1.onrender.com/carts?userId=${userId}`).subscribe((res)=>{
    console.log(res ,"getcartbody")
    if(res){
      this.cartItemLength.emit(res)
    }
  })
}
deleteCartItem(cartId:any){
  return this.http.delete(`https://ecommercedb-1.onrender.com/carts/${cartId}`)
}


deleteCartId(cartId:any){
  return this.http.delete(`https://ecommercedb-1.onrender.com/carts/${cartId}`).subscribe((res)=>{
    this.cartItemLength.emit([])
  })
}

}
