import { Component, Input, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';

@Component({
  selector: 'app-success-modal',
  templateUrl: './success-modal.component.html',
  styleUrls: ['./success-modal.component.css']
})
export class SuccessModalComponent implements OnInit {
@Input()inputJson:BehaviorSubject<any>
popShow:boolean
popMsg:string
popClass:string
popHeader:string="Message"
popRoute:string=''
  constructor(private router:Router) { }

  ngOnInit() {
    this.getDetails()
  }

  getDetails(){
    this.inputJson.subscribe((res)=>{
      console.log(res)
      this.popShow=res.popShow
      this.popMsg=res.popMsg
      this.popClass=res.popClass
      this.popRoute=res.popRoute
    })
  }
  closeModal(){
    this.popShow=false;
    if(this.popRoute){
this.router.navigate(['/'])
    }
  }
}
