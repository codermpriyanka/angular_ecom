import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { CheckoutServiceService } from './checkout-service.service';
import { cartPrice } from '../sign-up';
import {ProductserviceService} from '../product-details/productservice.service'
@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {
  addressForm:FormGroup
  loggedinUser:any
  userId:any
  cartDatas:any
  ordereMsg:string;
  cartPrice:cartPrice=
  {
    price:0,
    discount:0,
    tax:0,
    delivery:0,
    total:0
  }
  constructor(private router:Router,private checkoutService:CheckoutServiceService ,private ProductserviceService:ProductserviceService) { }
 
  ngOnInit() {
    this.loggedinUser=localStorage.getItem("loggedinUser")
    this.userId=JSON.parse(this.loggedinUser)[0].id
    this.addressForm=new FormGroup({
      emailId:new FormControl(''),
      address:new FormControl(''),
      contact:new FormControl('')
    })
    this.getCartDetails()
  }

  getCartDetails(){
  this.checkoutService.getCartDetails(this.userId).subscribe((res)=>{
    console.log(res)
    this.cartDatas=res
    let price=0;
    this.cartDatas.forEach((item)=>{
      price= price+Number(item.productPrice*item.quantity)
    })
    this.cartPrice.price=price
        // 5% discount
        this.cartPrice.discount=price/20
        // 10% tax
        this.cartPrice.tax=price/10
        this.cartPrice.delivery=100
        this.cartPrice.total= (price+this.cartPrice.tax+this.cartPrice.delivery)-this.cartPrice.discount
        console.log(this.cartPrice.total ,"total")

  })
  }

  submitOrder(){
   let json={
    ...this.addressForm.value,
   cartPrice: this.cartPrice.total,
   userId:this.userId
   }
   this.cartDatas.forEach((item)=>{
    setTimeout(()=>{
item.id && this.ProductserviceService.deleteCartId(item.id)
    },500)
   })
   this.checkoutService.myOrder(json).subscribe((res)=>{
  if(res){
    this.ordereMsg="Your Order has been placed."
    setTimeout(()=>{
      this.router.navigate(['/my-order'])
    },500)
    
  }
   })

  }
}
