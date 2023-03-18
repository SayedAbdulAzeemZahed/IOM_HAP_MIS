import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { HttpClient } from '@angular/common/http';
import { of, Observable } from 'rxjs';
import { delay } from 'rxjs/operators';
import { uniqueWarehouseNameValidator } from './../shared/validator/uniqueWarehouseNameValidator';
import { AlertifyService } from './alertify.service';
import { FormBuilder, FormGroup, Validators, FormControl, ValidationErrors } from '@angular/forms';
@Injectable({
  providedIn: 'root'
})
export class StockService {
  baseUrl = environment.apiUrl;
  availableRoles: any[] = [];

   addStockForm: FormGroup = this.fb.group({

    region: [null],
    province:[null],
    warehouseName: [null],
    project: [ ],
    kit: [],
    stockEntryDate:[],
    quantity:[],
    remarks:[],

  });

  editStockForm: FormGroup = this.fb.group({
    region: [null],
    province:[null],
    warehouseName: [null],
    project: [ ],
    kit: [],
    stockEntryDate:[],
    quantity:[],
    remarks:[],
  });

constructor(public fb: FormBuilder,
            private http: HttpClient,
            public uniqueWarehouseNameValidator: uniqueWarehouseNameValidator,
            private alertifyService: AlertifyService) { }

  // addStock(){
  //   return this.http.post(this.baseUrl + 'warehouse/addstock', this.addWarehouseForm.value);
  // }
  // editWarehouse(){
  //   return this.http.post(this.baseUrl + 'warehouse/editewarehouse/' + this.editWarehouseForm.getRawValue().WarehouseName, this.editWarhouseForm.getRawValue());
  // }
  // deleteWarehouse(userId: string) {
  //   return this.http.delete(this.baseUrl + 'warehouse/deletewarehouse/' + WarehouseId);
  // }

  // getAvailableRoles() {
  //   this.http.get(this.baseUrl + 'admin/availableRoles').subscribe((response: Array<string>)=>{
  //     this.availableRoles  = response;
  //   }, error =>{
  //     this.alertifyService.error('Unable to load available roles');
  //   });
  // }
}
