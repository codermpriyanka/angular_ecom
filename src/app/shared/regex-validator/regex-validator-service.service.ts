import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class RegexValidatorServiceService {

  constructor() { }
    // Mobile number – exactly 10 digits
    Mobile_10_digit:any = /^[0-9]{10}$/;
    // Email ID
    Email:any = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    // PAN Card (India) – 5 letters, 4 numbers, 1 letter (e.g. ABCDE1234F)
    Pan:any = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    Name:any =/^[A-Za-z]+$/;
    Password:any =/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#^()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;
    
}
