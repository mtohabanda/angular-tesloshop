import { FormUtils } from '@/utils/utils-form';
import { Component, input } from '@angular/core';
import { AbstractControl, ValidationErrors } from '@angular/forms';

@Component({
  selector: 'form-error-lable',
  imports: [],
  templateUrl: './form-error-lable.html',
  styleUrl: './form-error-lable.css',
})
export class FormErrorLable {
  control = input.required<AbstractControl>();

  get errorMessage(){
    const errors: ValidationErrors=this.control().errors || {};

    return this.control().touched && Object.keys(errors).length>0
    ? FormUtils.getTextError(errors)
    :null;
  }


}
