import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NgxPaginationModule } from 'ngx-pagination';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, NgxPaginationModule],
  templateUrl: './product.component.html',
  styleUrl: './product.component.scss'
})
export class ProductComponent {

  genNumbers: number[] = [];
  page: number = 1;
  rowCount: number = 10;

  ngOnInit() {
    this.generateRandomNumbers();
  }

  generateRandomNumbers(){
    for (let i = 0; i < 100; i++) {
      this.genNumbers.push(Math.floor(Math.random() * 1000)+1);
    }
  }

  pageChanged(event: any) {
    this.page = event;
    console.log('Page changed to: ' + this.page);
  }

}
