import { Component } from '@angular/core';
import { NgxPaginationModule } from 'ngx-pagination';
import { ProductComponent } from "./product/product.component";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProductComponent, NgxPaginationModule, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'Pagination';
}
