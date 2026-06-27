import { Component, inject, signal } from '@angular/core';
import { ProductTable } from "@/products/components/product-table/product-table";
import { ProductsService } from '@/products/services/products.service';
import { PaginationService } from '@/shared/components/pagination/pagination.service';
import { rxResource } from '@angular/core/rxjs-interop';
import { Pagination } from '@/shared/components/pagination/pagination';
import { FormsModule, ɵInternalFormsSharedModule } from "@angular/forms";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-products-admin-page',
  imports: [ProductTable, Pagination, ɵInternalFormsSharedModule, FormsModule, RouterLink],
  templateUrl: './products-admin-page.html',
  styleUrl: './products-admin-page.css',
})
export class ProductsAdminPage {
  productsService = inject(ProductsService);
  paginationService = inject(PaginationService);


  productPerPage = signal(10);

  productsResource = rxResource({
    params:()=>({page: this.paginationService.currentPage()-1, perPage :this.productPerPage()}),
    stream:({params})=>{
      return  this.productsService.getProducts({offset:params.page*9 , limit:params.perPage})
    }
  });
}
