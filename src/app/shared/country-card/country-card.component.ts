import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { CountryListItem } from '../../models/country.model';

@Component({
  selector: 'app-country-card',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule
  ],
  templateUrl: './country-card.component.html',
  styleUrl: './country-card.component.scss'
})
export class CountryCardComponent {

  @Input() country!: CountryListItem;
  @Output() select = new EventEmitter<string>();

  onClick() {
    this.select.emit(this.country.cca3);
  }
}
