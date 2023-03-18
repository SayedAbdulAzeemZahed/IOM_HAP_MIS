import { uniqueWarehouseNameValidator } from './../shared/validator/uniqueWarehouseNameValidator';
import { AlertifyService } from './alertify.service';
import { FormBuilder, FormGroup, Validators, FormControl, ValidationErrors } from '@angular/forms';
import { Injectable, OnInit } from '@angular/core';
import { environment } from 'src/environments/environment';
import { HttpClient } from '@angular/common/http';
import { of, Observable } from 'rxjs';
import { delay } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class WarehouseService {
  baseUrl = environment.apiUrl;
  availableRoles: any[] = [];

   addWarehouseForm: FormGroup = this.fb.group({
     w_id:[null],
    warehouseName: [null,
    {
      validators: [Validators.required],
      asyncValidators: [this.uniqueWarehouseNameValidator.validate.bind(this.uniqueWarehouseNameValidator)],
      updateOn: 'blur'
    }],

    region: [null],
    province:[null],

  });

  editWarehouseForm: FormGroup = this.fb.group({
    id: [null],
    WarehouseName: [{value: null, disabled: true}],

  });

constructor(public fb: FormBuilder,
            private http: HttpClient,
            public uniqueWarehouseNameValidator: uniqueWarehouseNameValidator,
            private alertifyService: AlertifyService) { }

  addWarehouse(){
    return this.http.post(this.baseUrl + 'warehouse/addwarehouse', this.addWarehouseForm.value);
  }
  getallwarehouse(){
    return this.http.get(this.baseUrl + 'warehouse/allwarehouse');
  }
  editWarehouse(){
    return this.http.post(this.baseUrl + 'warehouse/editewarehouse/', this.editWarehouseForm.value);
  }
  deleteWare_house(id: number) {
    return this.http.delete(this.baseUrl + 'warehouse/deletewarehouse/' + id);
  }
  // getAvailableRoles() {
  //   this.http.get(this.baseUrl + 'admin/availableRoles').subscribe((response: Array<string>)=>{
  //     this.availableRoles  = response;
  //   }, error =>{
  //     this.alertifyService.error('Unable to load available roles');
  //   });
  // }

}
