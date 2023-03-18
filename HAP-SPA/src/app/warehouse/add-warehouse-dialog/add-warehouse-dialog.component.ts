import { WarehouseComponent } from './../warehouse.component';
import { WarehouseService } from './../../_services/warehouse.service';
import { LookupService } from './../../_services/lookup.service';
import { AlertifyService } from './../../_services/alertify.service';
import { uniqueWarehouseNameValidator } from './../../shared/validator/uniqueWarehouseNameValidator';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormControl } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { InitialLookups } from 'src/app/models/InitialLookups';
import { Lookup } from 'src/app/models/Lookup';


@Component({
  selector: 'app-add-warehouse-dialog',
  templateUrl: './add-warehouse-dialog.component.html',
  styleUrls: ['./add-warehouse-dialog.component.css']
})
export class AddWarehouseDialogComponent implements OnInit {
  warehouseSubmitted = false;
  regions: Lookup[];
  provinces:Lookup[];
  allProvinces:Lookup[];
  constructor(public uniqueWarehouseNameValidator: uniqueWarehouseNameValidator,
              public alertifyService: AlertifyService,
              public WarehouseService: WarehouseService,
              public fb: FormBuilder,
              public dialogRef: MatDialogRef<AddWarehouseDialogComponent>,
              private lookupService: LookupService ) { }

 get f(){
  return this.WarehouseService.addWarehouseForm.controls;
 }

  ngOnInit(): void {

  this.lookupService.getInitialLookups().subscribe(data => {
    this.regions = data.regions;
    this.allProvinces = data.provinces;

  }
    );

  }
  cancelClick(){
    this.WarehouseService.addWarehouseForm.reset();
    this.dialogRef.close();
  }
  RegionChanged(event:any){
    if(event.value!= undefined){
      this.provinces=this.allProvinces.filter(x=>x.metaData==this.regions.find(r=>r.lookupName==event.value).lookupCode);
    }
    else{
      if(this.provinces!=undefined){
        this.provinces.length=0;
      }
    }
  }
  addWarehouse(){
    this.warehouseSubmitted = true;
    if ( this.WarehouseService.addWarehouseForm.invalid){
      return;
    }
    this.WarehouseService.addWarehouse().subscribe((response: any) => {
      this.alertifyService.success('Warehosue has been created successfully');
      this.WarehouseService.addWarehouseForm.reset();
      this.dialogRef.close(1);
    }, error => {
      this.alertifyService.error('Unable to create this warehouse');
    });
  }

}
