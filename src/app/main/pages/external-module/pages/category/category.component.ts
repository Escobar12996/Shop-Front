import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CategoryService } from 'api/services';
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
    private http: HttpClient,
    private categoryService: CategoryService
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

this.categoryService.externalCategory({url: this.categoryUrl}).subscribe(response => {
  console.log(response)
})

    const url = `http://192.168.217.128:8000/api/category/` + this.categoryUrl;
    let headers = new HttpHeaders({
      Accept: 'application/json',
      'Content-Type': 'application/json',
    });
    this.http.get(url, { headers: headers }).subscribe((response: any) => {
      this.allservices.loadPageDisable()
      this.loading = true;
      this.category = response;
    });
  }
}
