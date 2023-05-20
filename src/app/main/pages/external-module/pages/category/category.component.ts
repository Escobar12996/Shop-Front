import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CategoryAndProducts } from 'api/models';
import { CategoryService } from 'api/services/category.service';
import { AllServices } from 'src/app/services/allServices.service';
import { environment } from 'src/assets/environments/environment';

@Component({
  selector: 'app-category-external',
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.scss'],
})
export class CategoryComponent implements OnInit {

  enviromentUrl = environment.apiUrl;
  categoryUrl: string = '';
  category: CategoryAndProducts | undefined;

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
    this.categoryService
      .externalCategory({ url: this.categoryUrl })
      .subscribe((response: CategoryAndProducts) => {
        this.category = response;
        this.allservices.loadPageDisable();
      });
  }
}
