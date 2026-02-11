import { Component, OnInit } from '@angular/core';
import {MyOrderServiceService} from './my-order-service.service';
@Component({
  selector: 'app-my-order',
  templateUrl: './my-order.component.html',
  styleUrls: ['./my-order.component.css']
})
export class MyOrderComponent implements OnInit {
  loggedinUser:any
  userId:any
  orderedData:any
  constructor( private MyOrderServiceService:MyOrderServiceService) { }

  ngOnInit() {
    this.loggedinUser=localStorage.getItem("loggedinUser")
    this.userId=JSON.parse(this.loggedinUser)[0].id
  this.getOrderDetails()
  }

  getOrderDetails(){
this.MyOrderServiceService.myOrder(this.userId).subscribe((res)=>{
  console.log(res)
  this.orderedData=res
  console.log(this.orderedData ,"ordered Data")
})
  }

  cancelOrder(orderId:any){
    this.MyOrderServiceService.cancelOrder(orderId).subscribe((res)=>{
      console.log(res)
      this.getOrderDetails()
    })
  }
}
