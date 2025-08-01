import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { CatalogComponent } from './catalog/catalog.component';
import { CartComponent } from './cart/cart.component';
import { LoginComponent } from './login/login.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { ProductDetailsComponent } from './product-details/product-details.component';
import { RegisterComponent } from './register/register.component';
import { UserDetailsComponent } from './user-details/user-details.component';
import { ManageproductsComponent } from './manageproducts/manageproducts.component';
import { ViewProductsComponent } from './view-products/view-products.component';
import { AddProductComponent } from './add-product/add-product.component';
import { EditProductComponent } from './edit-product/edit-product.component';
import { ProfileComponent } from './profile/profile.component';
import { OrderHistoryComponent } from './order-history/order-history.component';  // תייבא את הקומפוננטה שלך


export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent, data: { nav: true, showheader: true }, title: 'Home' },
  { path: 'about', component: AboutComponent, data: { nav: true, showheader: true }, title: 'About' },
  { path: 'catalog', component: CatalogComponent, data: { nav: true, showheader: true }, title: 'Catalog' },
  { path: 'cart', component: CartComponent, data: { nav: true, showheader: true }, title: 'Cart' },

  {
    path: 'profile',
    component: ProfileComponent,
    data: { nav: false, showheader: true },
    title: 'Profile',
    children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      { path: 'login', component: LoginComponent, data: { nav: true, showheader: true }, title: 'Login' },
      { path: 'register', component: RegisterComponent, data: { nav: true, showheader: true }, title: 'Register' },
      { path: 'userdetails', component: UserDetailsComponent, data: { nav: true, showheader: true }, title: 'User Details' }
    ]
  },

  {
 path: 'manageproducts',
    component: ManageproductsComponent,
    data: { nav: true, showheader: true, requiresAdmin: true },
    title: 'Manage Products',
    children: [
      { path: '', redirectTo: 'viewProducts', pathMatch: 'full' },
      { path: 'viewProducts', component: ViewProductsComponent, data: { nav: true, showheader: true }, title: 'View Products' },
      { path: 'addProduct', component: AddProductComponent, data: { nav: false, showheader: true }, title: 'Add Product' },
      { path: 'editProduct/:id', component: EditProductComponent, data: { nav: false, showheader: true }, title: 'Edit Product' }
    ]
  },

  { path: 'product/:id', component: ProductDetailsComponent, data: { nav: false, showheader: false }, title: 'Product' },
{
  path: 'order-history/:email',
  component: OrderHistoryComponent,
  data:{nav:true,showheader:true},title: 'cart-history'
},

  { path: '**', component: NotFoundComponent, data: { nav: false, showheader: false }, title: '404 Not Found' }
];
