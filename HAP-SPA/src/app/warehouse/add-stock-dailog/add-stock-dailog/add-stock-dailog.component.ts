import { Component, OnInit } from '@angular/core';
import { AlertifyService } from '../../../_services/alertify.service';
import { WarehouseComponent } from '../../warehouse.component';
import { StockService } from '../../../_services/stock.service';
import { LookupService } from '../../../_services/lookup.service';
import { FormBuilder, FormGroup, FormControl } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { InitialLookups } from 'src/app/models/InitialLookups';
import { Lookup } from 'src/app/models/Lookup';
import { WarehouseService } from '../../../_services/warehouse.service';
import { uniqueWarehouseNameValidator } from '../../../shared/validator/uniqueWarehouseNameValidator';

@Component({
  selector: 'app-add-stock-dailog',
  templateUrl: './add-stock-dailog.component.html',
  styleUrls: ['./add-stock-dailog.component.css']
})
export class AddStockDailogComponent implements OnInit {

  constructor() { }


  ngOnInit(): void {
  }

}
