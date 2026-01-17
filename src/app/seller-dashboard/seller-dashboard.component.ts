import { Component, OnInit } from '@angular/core';
import { SellerProductService } from '../seller-add-product/seller-product.service';
import { sellerProd } from '../sign-up';
import { BehaviorSubject } from 'rxjs';

@Component({
  selector: 'app-seller-dashboard',
  templateUrl: './seller-dashboard.component.html',
  styleUrls: ['./seller-dashboard.component.css']
})
export class SellerDashboardComponent implements OnInit {
productList:sellerProd[]=[]
headerarray:any[]=[]
successMsg=new BehaviorSubject({})

  constructor(private SellerProductService:SellerProductService) { }

  ngOnInit() {
    this.getSellerProductList()
    this.headerarray=[ 'Sl.No','Name','Category','Description','Image','Price','Action']
  }
 
getSellerProductList(){
  this.SellerProductService.productList().subscribe((res)=>{
console.log(res)
this.productList=res
  })
}
dltProduct(id:number){
  this.SellerProductService.deleteProduct(id).subscribe((res)=>{
    console.log(res)
    if(res){
      this.getSellerProductList()
      this.successMsg.next({
        popShow:true,
        popMsg:"Deleted Successfully",
        popClass:"alert alert-danger",
        popRoute:""
      })
    }
  })


}
}
