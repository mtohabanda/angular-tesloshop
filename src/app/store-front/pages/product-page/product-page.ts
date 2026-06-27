import { ProductsService } from '@/products/services/products.service';
import { Component, inject, input } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ProductCarousel } from "@/products/components/product-carousel/product-carousel";


@Component({
  selector: 'app-product-page',
  imports: [ProductCarousel],
  templateUrl: './product-page.html',
  styleUrl: './product-page.css',
})
export class ProductPage {

  activateRoute = inject(ActivatedRoute)
  productsService = inject(ProductsService);

  productIdSlug: string = this.activateRoute.snapshot.params['idSlug'];


  productResource = rxResource({
    params:()=>({ idSlug: this.productIdSlug }),
    stream:({params})=>{
      return  this.productsService.getProductByIdSlug(params.idSlug)
    }
  });

}
