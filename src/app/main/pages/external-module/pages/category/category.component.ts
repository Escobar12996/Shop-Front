import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AllServices } from 'src/app/services/allServices.service';

@Component({
  selector: 'app-category-external',
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.scss'],
})
export class CategoryComponent implements OnInit {
  loading: boolean = false;
  categoryUrl: string = '';
  category: any = undefined;

  constructor(
    private activatedRoute: ActivatedRoute,
    private allservices: AllServices,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.categoryUrl = this.activatedRoute.snapshot.params['urlCategory'];
    this.loadPage();

    this.activatedRoute.paramMap.subscribe((params) => {
      this.categoryUrl = '' + params.get('urlCategory');
      this.loadPage();
    });
  }

  loadPage() {
    this.allservices.loadPageAdd();
    const url = `http://192.168.217.128:8000/api/category/` + this.categoryUrl;
    let headers = new HttpHeaders({
      Accept: 'application/json',
      'Content-Type': 'application/json',
    });
    this.http.get(url, { headers: headers }).subscribe((response: any) => {
      this.allservices.loadPageDis()
      this.loading = true;
      this.category = response;
    });
  }
}
