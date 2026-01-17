import { Component, OnInit } from '@angular/core';
import {SellerProductService} from'../seller-add-product/seller-product.service'
import { ActivatedRoute } from '@angular/router';
import { sellerProd } from '../sign-up';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent implements OnInit {
query:any
searchedProducts:sellerProd[]=[]
  constructor(private SellerProductService:SellerProductService,private router:ActivatedRoute) { }

  ngOnInit() {
  this.query=this.router.snapshot.paramMap.get('query')
  console.log(this.query,"query")
  this.getSearchedProducts()
  }
getSearchedProducts(){
  this.SellerProductService.trendySearchProducts(this.query).subscribe((res:any)=>{
    console.log(res ,"query product list")
    this.searchedProducts=res
  })
}

}
