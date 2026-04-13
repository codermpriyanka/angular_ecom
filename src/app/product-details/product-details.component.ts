import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductserviceService } from './productservice.service';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css']
})
export class ProductDetailsComponent implements OnInit {
productid:any
productList:any
productQty:number=1;
cartQuantity:number;
removeCartBoolean:boolean=false;
cartData:any

  constructor(private router:ActivatedRoute,private productdetailservice:ProductserviceService,private route:Router) { }

  ngOnInit() {
  this.productid=this.router.snapshot.paramMap.get('productid')
  console.log(this.productid ,"pp")
  this.getProducts()
  let cartItem=localStorage.getItem("localCart")
  if( this.productid && cartItem){
    let items=JSON.parse(cartItem)
    items=items.filter((item)=>{
     return  item.id==this.productid
    })
    if(items.length){
      this.removeCartBoolean=true;
    }else{
      this.removeCartBoolean=false
    }
    console.log(this.removeCartBoolean ,"remove cart boolean")
  }
  //to show cart item from API on refresh start
  let loggedinUser =localStorage.getItem("loggedinUser")
  console.log(loggedinUser,"user")
    let userId=JSON.parse(loggedinUser)[0].id
    console.log( userId)
    if(userId){
      this.productdetailservice.getCartList(userId)
      //sbscribing cart item because it is emiting cart number to header & to show remove button
      this.productdetailservice.cartItemLength.subscribe((result)=>{
        console.log(result ,"result")
        console.log(this.productid,"product id inside")
        let itemData=result.filter((item)=>{
        return this.productid.toString()==item.productId.toString()
        })
        if(itemData.length){
          this.removeCartBoolean=true;
          this.cartData=itemData[0].id
          console.log(this.cartData ,"cart Dta")
        }
      
        console.log(itemData ,"item data")
      })
    }
     //to show cart item from API on refresh end
  }
  getProducts(){
    this.productdetailservice.getProductsApi(this.productid).subscribe((res)=>{
      this.productList=res
      console.log(this.productList ,"priyanka details")
    })
  }

    handelCart(data:any){
      if(this.productQty<20 && data == 'plus'){
        this.productQty+=1;
      } else if(this.productQty>1 && data =='minus'){
        this.productQty-=1
      }
    }

  addToCart(){
    console.log("add to carrt callred")
    if(this.productList){
      this.productList.quantity=this.productQty
    }
    if(!localStorage.getItem("user")){
  this.productdetailservice.getCartItem(this.productList)
}else{
  console.log("user found")
  let loggedinUser =localStorage.getItem("loggedinUser")
  console.log(loggedinUser,"user")
    let userId=JSON.parse(loggedinUser)[0].id
    console.log(userId ,"userid")
    let productId=this.productList.id
    let cartDetails={
      ...this.productList,
      userId,
      productId
    }
    //deleting the id of this.productList
    delete cartDetails.id
    //storing cart item to API
    this.productdetailservice.postCartItems(cartDetails).subscribe((res)=>{
      console.log(res)
     
      //call to store cart
      this.productdetailservice.getCartList(userId)
     
    })
}
this.removeCartBoolean=true
  }

removeCart(productID:number){
  let loggedinUser =localStorage.getItem("loggedinUser")
    if(!loggedinUser){
      console.log(productID ,"remove productid")
      this.productdetailservice.removeCartData(productID)
      this.removeCartBoolean=false;
    } else{
      let userId=JSON.parse(loggedinUser)[0].id
      this.productdetailservice.deleteCartItem(this.cartData).subscribe((res)=>{
        console.log(res)
        if(res){
          this.removeCartBoolean=false;
           //call to store cart
      this.productdetailservice.getCartList(userId)
        }
      })
    }

}

buyNow(){
  this.route.navigate(['/cart-page'])
}
}
