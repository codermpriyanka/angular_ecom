import { Component, OnInit } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { SellerProductService } from '../seller-add-product/seller-product.service';
import { ProductserviceService } from '../product-details/productservice.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  seller:any;
  menuType:string='default'
  auth:string=''
  sellerName:string='';
  searchProductsonHeade:any;
  searchedProd:any
  user:any;
  loginUser:any
  loggedinUser:any
  cartData:{}
  cartCount:0
  userId:any
  constructor(private router:Router,private SellerProductService:SellerProductService,private ProductserviceService:ProductserviceService) { }

  ngOnInit() {
    this.loggedinUser=localStorage.getItem("loggedinUser")
    this.router.events.subscribe((res)=>{
     if(res instanceof NavigationEnd){
      this.seller=localStorage.getItem("seller")
        this.loginUser=JSON.parse(localStorage.getItem("user"))

       // this.user=JSON.parse(localStorage.getItem("userFirstName"))
      this.sellerName=JSON.parse(localStorage.getItem('name'))
      console.log(res.url)
      if(this.seller && res.url.includes('seller')){
        console.log("priy")
        this.menuType='seller'
        console.log(this.menuType)
      } else if(this.loginUser){
        this.menuType='user'
        this.userId=JSON.parse(this.loggedinUser)[0].id
        console.log(this.userId ,"user id header")
        this.ProductserviceService.getCartList(this.userId)
      }else{
        this.menuType='default'
        console.log(this.menuType)
      }
     
     }
    })
    let cartItems=JSON.parse(localStorage.getItem("localCart"))
    console.log(cartItems ,"localCart")
  if(cartItems){
    this.cartCount=cartItems.length
    console.log(this.cartCount,"cart")
  }
 
  
  this.ProductserviceService.cartItemLength.subscribe((count)=>{
    this.cartCount=count.length
    console.log(this.cartCount ,"cartcount")
  })
  }

  logOut(){
    localStorage.removeItem('seller')
    localStorage.removeItem('userFirstName')
    localStorage.removeItem('user')
    localStorage.removeItem("loggedinUser")
    localStorage.removeItem("auth")
    this.router.navigate(['/'])
  }

  cartOpen(){
    if((this.loggedinUser) && (this.cartCount)>0){
      this.router.navigate(['/cart-page'])
    }else if(!this.loggedinUser){
this.router.navigate(['/user-auth'])
    }
  }
  searchProducts(query:KeyboardEvent){
    if(query){
      const element=query.target as HTMLInputElement;
      if(!element.value){
        this.searchProductsonHeade=undefined 
      }
 this.SellerProductService.trendySearchProducts(element.value).subscribe((res)=>{
this.searchProductsonHeade=res
console.log(this.searchProductsonHeade,"auto")
if(this.searchProductsonHeade.length>5){
  this.searchProductsonHeade = this.searchProductsonHeade.slice(0, 5);
}
 })
    }
  }
  searchProductsblur(){
    this.searchProductsonHeade=undefined  
  }
  searchActual(data:any){
   this.router.navigate(['/product-details/'+data])
    this.searchProductsonHeade=undefined  
  }
  searchObjects(){
console.log(this.searchedProd)
if(!this.searchedProd || this.searchedProd.trim()==''){
  return
}
this.router.navigate(['search-products',this.searchedProd.trim()])
  }

  
}

