import { Component, OnInit, ViewChild } from '@angular/core';

import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { Router } from '@angular/router';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import { AssociateData } from '../../services/associate-data';
import { Associates } from '../../models/list';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import{ MatSelectModule} from '@angular/material/select'
import { CommonModule } from '@angular/common';



@Component({
  selector: 'app-dash-board',
  templateUrl: './dash-board.html',
  styleUrls: ['./dash-board.scss'],
  standalone:true,
  imports:[MatPaginatorModule,MatTableModule,FormsModule,MatIconModule,MatSelectModule,CommonModule]
})
export class DashBoardComponent implements OnInit {
  associateData = new MatTableDataSource<any>();
  displayedColumns: string[] = [
    'empId',
    'name',
    'mentorName',
    'level',
    'percentage',
    'actions',
    'delete',
    'details',
  ];
  filterData = new MatTableDataSource<any>();
  empIdFilter: any;
  nameFilter: any;
  mentorFilter: any;
  levelFilter: any;
  percentageFilter: any;
  columnFilters: { [key: string]: string } = {};
  newRow: Associates = {
    EmpNo: '',
    Name: '',
    Mentor: '',
    Level: '',
    StartDate: '',
    EndDate: '',
    CompletionStatus: 0,
  };


  isAddRowFormOpen = false;

show  =true;
  @ViewChild(MatPaginator) paginator: MatPaginator | undefined;


  constructor(
    private listService: AssociateData,
    private router: Router
  ) {}


  ngOnInit() {
    const storedData = sessionStorage.getItem('associateData');
    if (storedData) {
      this.associateData = new MatTableDataSource(JSON.parse(storedData));
      this.filterData = this.associateData as any;
     
    } else {
      this.listService.getList().subscribe((data) => {
        this.associateData.data = data;
        this.filterData = data as any;
      });
    }
    this.associateData.filterPredicate = (data, filter) => {
      const filters = JSON.parse(filter);
      return Object.keys(filters).every((key) => {
        const dataValue = data[key]?.toString().toLowerCase() || '';
        const filterValue = filters[key].toLowerCase();
        return dataValue.includes(filterValue);
      });
    };
  }


  applyColumnFilter(column: string, value: string): void {
    this.columnFilters[column] = value;
    this.associateData.filter = JSON.stringify(this.columnFilters);
  }

  toggle(){
    this.show=!this.show;
  }


  ngAfterViewInit() {
    if (this.associateData && this.paginator) {
      this.associateData.paginator = this.paginator;
    }
  }
  // Add a new row
  openAddRowForm() {
    console.log(this.isAddRowFormOpen,"open")
    this.isAddRowFormOpen = true;
     console.log(this.isAddRowFormOpen,"open11")
  }


  // Close Row
  closeAddRowForm() {
    this.isAddRowFormOpen = false;
  }


  // Submit the new row data
  submitAddRow() {
    if (this.newRow.Name && this.newRow.Level) {
      this.associateData.data = [
        { ...this.newRow },
        ...this.associateData.data,
      ];

      this.listService.updateList(this.newRow).subscribe(res=>{
        console.log(res);
      })
      this.isAddRowFormOpen = false;
      this.resetNewRow();
    }
  }


  // Reset
  resetNewRow() {
    this.newRow = {
      EmpNo: '',
      Name: '',
      Mentor: '',
      Level: '',
      StartDate: '',
      EndDate: '',
      CompletionStatus: 0,
    };
  }


  // Edit a row
  editRow(row: Associates) {
    let rowToStore: any;
    let percentage = prompt('CompletionStatus', String(row.CompletionStatus));
    if (percentage !== null) {
      row.CompletionStatus = Number(percentage);
      this.associateData.data = [...this.associateData.data];
      rowToStore;
    }
    const data = this.associateData.data.map((item) =>
      item.EmpNo === row.EmpNo ? row : item
    );


    this.associateData.data = data;
    sessionStorage.setItem('associateData', JSON.stringify(data));
  }


  goToDetails(empId: any) {
    this.router.navigate(['/details', empId]);
  }
  delete(i: any) {
    const confirmDelete = confirm(
      'Delete confirm?'
    );
    if (confirmDelete) {
      this.associateData.data = this.associateData.data.filter(
        (item) => item.EmpNo !== i
      );
      this.associateData._updateChangeSubscription();
      sessionStorage.setItem(
        'associateData',
        JSON.stringify(this.associateData._updateChangeSubscription())
      );
    }
  }


  get uniqueLevels(): string[] {
    const allLevels = this.associateData.data.map(item => item.Level);
    return Array.from(new Set(allLevels));
  }


  get uniqueMentors(): string[]{
    const allLevels = this.associateData.data.map(item => item.Mentor);
    return Array.from(new Set(allLevels));
  }


  applyDropdownFilter(column: string, value: string) {
    this.applyColumnFilter(column, value);
  }
 


  downloadExcel(): void {
    const worksheet = XLSX.utils.json_to_sheet(this.associateData.data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'TableData');
    const excelBuffer: any = XLSX.write(workbook, {
      bookType: 'xlsx',
      type: 'array',
    });
    const blob = new Blob([excelBuffer], { type: 'application/octet-stream' });
    saveAs(blob, 'table-data.xlsx');
  }
}
