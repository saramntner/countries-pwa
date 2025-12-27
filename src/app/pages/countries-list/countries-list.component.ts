import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { CountriesService } from '../../services/countries.service';
import { CountryListItem } from '../../models/country.model';
import { CountryCardComponent } from '../../shared/country-card/country-card.component';
import { CountryGridComponent } from '../../shared/country-grid/country-grid.component';

type ViewMode = 'cards' | 'table';

@Component({
  selector: 'app-countries-list',
  standalone: true,
  imports: [
    CommonModule,
    MatProgressSpinnerModule,
    MatButtonModule,
    MatIconModule,
    CountryCardComponent,
    CountryGridComponent
  ],
  templateUrl: './countries-list.component.html',
  styleUrl: './countries-list.component.scss'
})
export class CountriesListComponent {

  loading = true;
  viewMode: ViewMode = 'cards';
  countries: CountryListItem[] = [];

  constructor(private api: CountriesService, private router: Router) {
    this.api.getAllCountries().subscribe({
      next: (res) => {
        this.countries = res;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  setMode(mode: ViewMode) {
    this.viewMode = mode;
  }

  goDetail(code: string) {
    this.router.navigateByUrl(`/countries/${code}`);
  }
}
