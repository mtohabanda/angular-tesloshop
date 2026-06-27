import { Product } from '@/products/interfaces/product.interface';
import { Component, computed, inject, input, OnInit, signal } from '@angular/core';
import { ProductCarousel } from "@/products/components/product-carousel/product-carousel";
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormUtils } from '@/utils/utils-form';
import { FormErrorLable } from "@/shared/form-error-lable/form-error-lable";
import { ProductsService } from '@/products/services/products.service';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'product-details',
  imports: [ProductCarousel, ReactiveFormsModule, FormErrorLable],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails implements OnInit {
  product = input.required<Product>();
  productService = inject(ProductsService)
  router = inject(Router);

  fb=inject(FormBuilder)
  wasSaved = signal(false);

  imageFileList: FileList|undefined=undefined;
  tempImages = signal<string[]>([]);

  imageToCarousel = computed(()=>{
    const currentProductImages = [...this.product().images, ...this.tempImages()];
    return currentProductImages;
  })

  productForm = this.fb.group({
    title:['',Validators.required],
    description:['', Validators.required],
    slug:['', [Validators.required, Validators.pattern(FormUtils.slugPattern)]],
    price:[0, [Validators.required, Validators.min(0)]],
    stock:[0, [Validators.required, Validators.min(0)]],
    sizes:[['']],
    images:[[]],
    tags:[''],
    gender:['men',[Validators.required, Validators.pattern(/men|women|kid|unisex/)]],
  })


  sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

  ngOnInit(): void {
    this.productForm.reset(this.product() as any);
    this.setFormValue(this.product())
  }

  setFormValue(formLike: Partial<Product>){
    this.productForm.reset(this.product() as any)
    this.productForm.patchValue({tags: formLike.tags?.join(',')})
  }

  onSizeClicked(size:string){
    const currentSizes = this.productForm.value.sizes??[];

    if(currentSizes.includes(size)){
      currentSizes.splice(currentSizes.indexOf(size),1);
    }else{
      currentSizes.push(size);
    }

    this.productForm.patchValue({sizes: currentSizes});
  }

  async onSubmit(){
    const isValid = this.productForm.valid;
    this.productForm.markAllAsTouched();

    if(!isValid) return;

    const formValue = this.productForm.value

    const productLike:Partial<Product> = {
      ... (formValue as any),
      tags: formValue.tags
            ?.toLowerCase()
            .split(',')
            .map((tag) => tag.trim())??[]
    };

    if(this.product().id === 'new'){
      const product = await firstValueFrom(
        this.productService.createProduct(productLike, this.imageFileList)
      )

       this.router.navigate(['/admin/products', product.id])

    }else{
      await firstValueFrom(
          this.productService
          .updateProduct( this.product().id, productLike, this.imageFileList)
      );
    }
    this.wasSaved.set(true);
    setTimeout(() => {
       this.wasSaved.set(false);
    }, 3000);
  }

  //Images
  onFilesChanged(event: Event){
    const fileList = (event.target as HTMLInputElement).files;
    this.imageFileList = fileList ?? undefined;

    const imageUrls = Array.from (fileList??[])
    .map(file => URL.createObjectURL(file));

    this.tempImages.set(imageUrls)

  }
}
