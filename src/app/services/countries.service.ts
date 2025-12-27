import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CountryDetail, CountryListItem } from '../models/country.model';

@Injectable({ providedIn: 'root' })
export class CountriesService {
  private base = 'https://restcountries.com/v3.1';

  constructor(private http: HttpClient) {}

  getAllCountries(): Observable<CountryListItem[]> {
    return this.http.get<CountryListItem[]>(
      `${this.base}/all?fields=name,cca3,region,subregion,capital,population,flags`
    );
  }
  
  getCountryByCode(code: string): Observable<CountryDetail> {
    const url =
    `${this.base}/alpha/${code}` +
    `?fields=name,cca3,region,subregion,capital,population,flags,` +
    `languages,currencies,timezones,borders,maps,coatOfArms,continents`;
    
    return this.http.get<CountryDetail>(url);
  }
}
