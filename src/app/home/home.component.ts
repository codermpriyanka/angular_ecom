import { Component, OnInit } from '@angular/core';
import { SellerProductService } from '../seller-add-product/seller-product.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  trendyProd :any[]=[]

  constructor(private sellerProductService:SellerProductService) { }

  ngOnInit() {
    this.getTrendyProductLists()
  }

  getTrendyProductLists(){
    this.sellerProductService.trendyProducts().subscribe((res:any)=>{
      console.log(res)
      this.trendyProd=res
    })
  }

}
