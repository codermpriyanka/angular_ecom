export interface SignUp {
    id:number,
    mobileNumber:string,
    emailId:string,
    crpassword:string,
    copassword:string
}

export interface logIn{
    logemailId:string,
    loginpassword:string
}

export interface sellerProd{
    productName:string,
    productCategory:string,
    prouctDesc:string,
    productImage:string,
    productPrice:string
}
