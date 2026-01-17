import { Component, OnInit, Output } from '@angular/core';
import { NgForm } from '@angular/forms';
import { sellerProd } from '../sign-up';
import { SellerProductService } from './seller-product.service';
import { BehaviorSubject } from 'rxjs';

@Component({
  selector: 'app-seller-add-product',
  templateUrl: './seller-add-product.component.html',
  styleUrls: ['./seller-add-product.component.css']
})
export class SellerAddProductComponent implements OnInit {

sucessMsg=new BehaviorSubject({})
  constructor(private http_:SellerProductService) { }

  ngOnInit() {
  }

  submitSellerForm(form:NgForm){
const submitSell:sellerProd=form.value
this.http_.subSellerProduct(submitSell).subscribe((res)=>{
  console.log(res)
  this.sucessMsg.next({
    popShow:true,
    popMsg:"Added Successfully",
    popClass:"alert alert-danger",
    popRoute:""
  })
})
  }
}
