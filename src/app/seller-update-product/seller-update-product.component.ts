import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BehaviorSubject } from 'rxjs/internal/BehaviorSubject';
import { SellerUpdateServiceService } from './seller-update-service.service';

@Component({
  selector: 'app-seller-update-product',
  templateUrl: './seller-update-product.component.html',
  styleUrls: ['./seller-update-product.component.css']
})
export class SellerUpdateProductComponent implements OnInit {
  sucessMsg=new BehaviorSubject({})
  productList:any
  routerId:any;
  constructor(private router:ActivatedRoute,private sellerUpdateService:SellerUpdateServiceService) { }

  ngOnInit() {
    this.routerId=this.router.snapshot.paramMap.get('id')
    this.getUpdateProduct()
  }

  getUpdateProduct(){
    this.sellerUpdateService.getApi(this.routerId).subscribe((res)=>{
      console.log(res ,"router prod")
      this.productList=res
    })
  }
  subUpdateSellerForm(form:any){
    const json={
      ...form.value,
      id:this.routerId
    }
    console.log(form.value)

    this.sellerUpdateService.updateSellerProduct(json).subscribe((res)=>{
      console.log(res)
      if(res){
        this.sucessMsg.next({
          popShow:true,
          popMsg:"Updated Successfully",
          popClass:"alert alert-danger",
          popRoute:""
        })
      }
    })
  }
}
