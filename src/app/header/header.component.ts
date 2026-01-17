import { Component, OnInit } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { SellerProductService } from '../seller-add-product/seller-product.service';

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
  
  constructor(private router:Router,private SellerProductService:SellerProductService) { }

  ngOnInit() {
    this.router.events.subscribe((res)=>{
     if(res instanceof NavigationEnd){
      this.seller=localStorage.getItem("seller")
      this.sellerName=JSON.parse(localStorage.getItem('name'))
      console.log(res.url)
      if(this.seller && res.url.includes('seller')){
        console.log("priy")
        this.menuType='seller'
        console.log(this.menuType)
      }else{
        this.menuType='default'
        console.log(this.menuType)
      }
     }
    })

  }

  logOut(){
    localStorage.removeItem('seller')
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
    this.searchedProd=data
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

