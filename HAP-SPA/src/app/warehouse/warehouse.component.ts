import { DialogData } from './../shared/dialog/delete/delete-dialog.component';
import { WarehouseDto } from './../models/Warehouse';
import { StockDto } from './../models/stock';
import { AlertifyService } from './../_services/alertify.service';
import { Component, OnInit , ViewChild} from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTable, MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { FormArray, FormBuilder } from '@angular/forms';
import { AuthService } from 'src/app/_services/auth.service';
import { AddWarehouseDialogComponent } from './add-warehouse-dialog/add-warehouse-dialog.component';
import { WarehouseService } from '../_services/warehouse.service';
import { StockService } from '../_services/stock.service';
import { AddStockDailogComponent } from './add-stock-dailog/add-stock-dailog/add-stock-dailog.component';
import { DeleteDialogComponent } from 'src/app/shared/dialog/delete/delete-dialog.component';
import { EditewarehouseDialogComponent } from './Editwarehouse-dialog/editewarehouse-dialog/editewarehouse-dialog.component';


@Component({
  selector: 'app-warehouse',
  templateUrl: './warehouse.component.html',
  styleUrls: ['./warehouse.component.css']
})
export class WarehouseComponent implements OnInit {
 @ViewChild(MatPaginator) paginator: MatPaginator;
dataSource: MatTableDataSource<WarehouseDto>;

  searchKey: string;
  // menus:Menu[];
  /** Columns displayed in the table. Columns IDs can be added, removed, or reordered. */
  displayedColumns = [ 'id','region','province','warehouseName','actions'];
 constructor(
             private alertifyService: AlertifyService,
             public dialog: MatDialog,
             public warehouseservice:WarehouseService,
             public fb: FormBuilder,
             public authService: AuthService){
 }
  ngOnInit() {
    // this.menus=this.authService.currentUser.menu;
    this.getallwarehouse();
    console.log(this.authService.currentUser);
    console.log(this.authService.currentUser.region)
    console.log(this.authService.currentUser.province)
  }

  addWarehouse(){

    console.warn('working');
    const dialogRef = this.dialog.open(AddWarehouseDialogComponent, {
      width: '60%',
      data: {}
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result === 1){
        this.getallwarehouse();
      }
    });
  }
  getallwarehouse(){
    this.warehouseservice.getallwarehouse().subscribe((warehouses: WarehouseDto[]) => {
      console.log('data + warehouse data ' + JSON.stringify(warehouses));
      this.dataSource = new MatTableDataSource(warehouses);
      this.dataSource.paginator = this.paginator;
    }, error => {
      this.alertifyService.error(error);
    });
  }

  // getWarehouse(){
  //   this.WarehouseService.getWarehouse("TypeofIncident").subscribe((lookupValues: LookupValue[]) => {
  //     this.dataSource = new MatTableDataSource(lookupValues);
  //     this.dataSource.paginator = this.paginator;
  //     this.table.dataSource = this.dataSource;
  //   }, error => {
  //     this.alertifyService.error(error);
  //     console.log("error "+ JSON.stringify(error));
  //   });
  // }
  // ngAfterViewInit() {
  //   //this.dataSource.sort = this.sort;
  //    }
  // applyFilter() {
  //   this.dataSource.filter = this.searchKey.trim().toLowerCase();
  //   if (this.dataSource.paginator) {
  //     this.dataSource.paginator.firstPage();
  //   }
  // }
  applyRoleFilter() {
    this.dataSource.filter = this.searchKey.trim().toLowerCase();
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  // clearFilter(){
  //   this.searchKey = '';
  //   this.applyFilter();
  //   this.applyRoleFilter();
  // }
deleteWarehouse(id:number)
{
  console.warn('working');
     const dialogRef = this.dialog.open(DeleteDialogComponent, {
      width: '30%',
      data: {title: 'Delete Warehouse', description: 'Are you sure to delete this Warehouse?'}
    });
  dialogRef.afterClosed().subscribe(result =>
    {
    if (result === 1)
    {
      this.warehouseservice.deleteWare_house(id).subscribe((response: any)=>
      {
        this.dataSource.data.forEach((element,index)=>{
          if(element.id == id){
           //this.dataSource.data.splice(index, 1);
           element.isActive = false;
           this.dataSource.paginator = this.paginator;
         //this.table.renderRows();
           //delete this.dataSource.data[index];
          }
        });
        this.alertifyService.success('Warehouse has been deleted');
      },error =>{
        this.alertifyService.error('Unable to delete the Warehouse');
      })
      console.log("delete yes clicked");
    }
  });

}

  addStock()
  {


    // const dialogRef = this.dialog.open(AddStockDailogComponent, {
    //   width: '60%',
    //   data: {}
    // });
    // dialogRef.afterClosed().subscribe(result => {
    //   if (result === 1){



    //     // this.getAllUserWithRoles();
    //   }
    // });
  }

  editWarehouse(){

    console.warn('working');
    // this.WarehouseService.editWarehouseForm.patchValue({
    //   ...Warehouse
    // });
    // const dialogRef = this.dialog.open(EditWarehouseDialogComponent, {
    //   width: '60%',
    //   data: {}
    // });
    // dialogRef.afterClosed().subscribe(result => {
    //   if (result === 1){
    //     this.getallwarehouse();
    //   }
    // });
    // if (!lookupValue){
    //   return;
    // }
    // this.lookupService.editLookupForm.patchValue({
    //   ...lookupValue
    // });
    // const dialogRef = this.dialog.open(EditLookupDialogComponent, {
    //   width: '60%',
    //   data: {}
    // });
    // dialogRef.afterClosed().subscribe(result => {
    //   if (result === 1){
    //     this.getLookups();
    //   }
    // });
  }

}


