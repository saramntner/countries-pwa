import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { CountryListItem } from '../../models/country.model';

@Component({
  selector: 'app-country-grid',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule
  ],
  templateUrl: './country-grid.component.html',
  styleUrl: './country-grid.component.scss'
})
export class CountryGridComponent {

  @Input() countries: CountryListItem[] = [];
  @Output() rowClick = new EventEmitter<string>();

  displayedColumns = ['flag', 'name', 'region', 'capital', 'population'];

  onRow(code: string) {
    this.rowClick.emit(code);
  }
}
