import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTabsModule } from '@angular/material/tabs';

import { CountriesService } from '../../services/countries.service';
import { CountryDetail } from '../../models/country.model';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-country-detail',
  standalone: true,
  imports: [
    CommonModule,
    MatProgressSpinnerModule,
    MatTabsModule,
    MatIcon
  ],
  templateUrl: './country-detail.component.html',
  styleUrl: './country-detail.component.scss'
})
export class CountryDetailComponent {

  loading = true;
  showAll = false;
  country?: CountryDetail;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private api: CountriesService
  ) {
    
    const code = this.route.snapshot.paramMap.get('code')!;
    
    this.api.getCountryByCode(code).subscribe({
      next: (country) => {
        this.country = country;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  back() {
    this.router.navigateByUrl('/countries');
  }

  toggleDetails() {
    this.showAll = !this.showAll;
  }

  languagesList(): string[] {
    return this.country?.languages
      ? Object.values(this.country.languages)
      : [];
  }
}
