import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Employee } from './employee';
import { Products } from './products';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-services-demo');

  public employees: {
    id: number;
    firstname: string;
    lastname: string;
    email: string;
  }[] = [];

  public products: {
    productId: string;
    productName: string;
    description: string;
    price: number;
  }[] = [];

  constructor(
    private employeeService: Employee,
    private productsService: Products
  ) {}

  ngOnInit(): void {
    this.employees = this.employeeService.getEmployees();
    this.products = this.productsService.getProducts();
  }
}
