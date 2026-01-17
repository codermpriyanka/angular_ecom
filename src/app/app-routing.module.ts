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


const routes: Routes = [
  {path:'',component:HomeComponent},
  {path:"seller-auth",component:SellerAuthComponent},
  {path:"seller-dashboard",component:SellerDashboardComponent,canActivate:[AuthGuard]},
  {path:"page-not-found",component:PageNotfoundComponent},
  {path:'seller-add-product',component:SellerAddProductComponent,canActivate:[AuthGuard]},
  {path:'seller-update-product/:id',component:SellerUpdateProductComponent,canActivate:[AuthGuard]},
  {path:'search-products/:query',component:SearchComponent},
  {path:'product-details/:productid',component:ProductDetailsComponent,canActivate:[AuthGuard]}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
