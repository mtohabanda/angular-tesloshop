import { Component, inject } from '@angular/core';
import { ProductCardComponent } from "@/products/components/product-card/product-card";
import { ProductsService } from '@/products/services/products.service';
import { rxResource } from '@angular/core/rxjs-interop';
import { Pagination } from "@/shared/components/pagination/pagination";
import { PaginationService } from '@/shared/components/pagination/pagination.service';

@Component({
  selector: 'app-home-page',
  imports: [ProductCardComponent, Pagination],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage {
  productsService = inject(ProductsService);
  paginationService = inject(PaginationService);

  productsResource = rxResource({
    params:()=>({page: this.paginationService.currentPage()-1}),
    stream:({params})=>{
      return  this.productsService.getProducts({offset:params.page*9})
    }
  });

}
