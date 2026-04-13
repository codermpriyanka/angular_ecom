import { Component, OnInit } from '@angular/core';
import { CartServiceService } from './cart-service.service';
import { cartPrice } from '../sign-up';
import { Router } from '@angular/router';
import { ProductserviceService } from '../product-details/productservice.service';

@Component({
  selector: 'app-cart-details',
  templateUrl: './cart-details.component.html',
  styleUrls: ['./cart-details.component.css']
})
export class CartDetailsComponent implements OnInit {
  loggedinUser:any
  userId:any
  cartDetails:any
  cartPrice:cartPrice=
  {
    price:0,
    discount:0,
    tax:0,
    delivery:0,
    total:0
  }
  constructor(private cartService:CartServiceService,private router:Router,private productdetailservice:ProductserviceService) { }

  ngOnInit() {
    this.loggedinUser=localStorage.getItem("loggedinUser")
    this.userId=JSON.parse(this.loggedinUser)[0].id
    console.log(this.userId ,"userid of cart")
    this.getCartDetails()
  }
 
getCartDetails(){
  this.cartService.getCartDetails(this.userId).subscribe((res)=>{
    let price=0;
    this.cartDetails=res
    console.log(this.cartDetails ,"card details as per user id")
    this.cartDetails.forEach((item)=>{
      console.log(item.productPrice,item.quantity, "ppppp")
  price=price+(Number(item.productPrice.replace(/,/g, '')) *(item.quantity))
    })
    console.log(Number(price) ,"priceeee")
    this.cartPrice.price=price
    console.log(this.cartPrice ,"cart price")
    // 5% discount
    this.cartPrice.discount=price/20
    // 10% tax
    this.cartPrice.tax=price/10
    this.cartPrice.delivery=100
    this.cartPrice.total= (price+this.cartPrice.tax+this.cartPrice.delivery)-this.cartPrice.discount
    console.log(this.cartPrice.total ,"total")
    
    if(!this.cartDetails.length){
      this.router.navigate(['/'])
    }
  })
}

checkOut(){
this.router.navigate(['/checkout'])
}
removeCart(productId:number){
this.productdetailservice.deleteCartItem(productId).subscribe((res)=>{
  console.log(res ,"delete cart")
  //call getCartDetails Function to reload the cart details on this page
    this.getCartDetails()
})
}

}
