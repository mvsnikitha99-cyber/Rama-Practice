import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Associates } from '../models/list';


@Injectable({
  providedIn: 'root'
})
export class AssociateData {


  constructor(private http:HttpClient) {


   }


   getList(): Observable<Associates[]>{
    return this.http.get<Associates[]>('http://localhost/api/data.json');
   }


   getEmpData():Observable<any>{
    return this.http.get<any>('assets/mocks/level1.json')
   }

   updateList(newData:any): Observable<any>{
    return this.http.post('http://localhost/api/save.php',JSON.stringify(newData),
  {headers:{'Content-Type':'application/json'}});
   }

}
