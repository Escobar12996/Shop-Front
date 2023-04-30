import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { AllServices } from 'src/app/services/allServices.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {

newProducts: any = [];

  constructor(private alservices: AllServices, private http: HttpClient) {}

  ngOnInit(): void {
    this.alservices.loadPageAdd();
    const url = `http://192.168.217.128:8000/api/newsProducts`;
    let headers = new HttpHeaders({
      Accept: 'application/json',
      'Content-Type': 'application/json',
    });
    this.http.get(url, { headers: headers }).subscribe((response: any) => {
      console.log(response);
      this.newProducts = response;
      this.alservices.loadPageDis()
    });
  }

}
