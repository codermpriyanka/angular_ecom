import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductserviceService } from './productservice.service';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css']
})
export class ProductDetailsComponent implements OnInit {
productid:any
productList:any
  constructor(private router:ActivatedRoute,private productdetailservice:ProductserviceService) { }

  ngOnInit() {
  this.productid=this.router.snapshot.paramMap.get('productid')
  console.log(this.productid ,"pp")
  this.getProducts()
  }
  getProducts(){
    this.productdetailservice.getProductsApi(this.productid).subscribe((res)=>{
      this.productList=res
      console.log(this.productList ,"priyanka details")
    })
  }

}
