import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { SellerAuthComponent } from './seller-auth/seller-auth.component';
import { SellerDashboardComponent } from './seller-dashboard/seller-dashboard.component';
import { AuthGuard } from './auth.guard';
import { PageNotfoundComponent } from './page-notfound/page-notfound.component';
import { SellerAddProductComponent } from './seller-add-product/seller-add-product.component';
import { SellerUpdateProductComponent } from './seller-update-product/seller-update-product.component';
import { SearchComponent } from './search/search.component';
import { ProductDetailsComponent } from './product-details/product-details.component';
import { UserAuthComponent } from './user-auth/user-auth.component';
import { CartDetailsComponent } from './cart-details/cart-details.component';
import { CheckoutComponent } from './checkout/checkout.component';
import { MyOrderComponent } from './my-order/my-order.component';


const routes: Routes = [
  {path:'',component:HomeComponent},
  {path:"seller-auth",component:SellerAuthComponent},
  {path:"seller-dashboard",component:SellerDashboardComponent,canActivate:[AuthGuard]},
  {path:"page-not-found",component:PageNotfoundComponent},
  {path:'seller-add-product',component:SellerAddProductComponent,canActivate:[AuthGuard]},
  {path:'seller-update-product/:id',component:SellerUpdateProductComponent,canActivate:[AuthGuard]},
  {path:'search-products/:query',component:SearchComponent},
  {path:'product-details/:productid',component:ProductDetailsComponent,canActivate:[AuthGuard]},
  {path:'user-auth',component:UserAuthComponent},
  {path:'cart-page',component:CartDetailsComponent,canActivate:[AuthGuard]},
  {path:"checkout",component:CheckoutComponent,canActivate:[AuthGuard]},
  {path:"my-order",component:MyOrderComponent,canActivate:[AuthGuard]}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
