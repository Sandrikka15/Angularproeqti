
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../services/api';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {

  stations: any[] = [];
  trains: any[] = [];
  departures: any[] = [];
    api: any;

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.api.getStations().subscribe((resp: any) => {
      this.stations = resp ?? [];
      this.cdr.detectChanges();
    });

    this.api.getTrains().subscribe((resp: any) => {
      this.trains = resp ?? [];
      this.cdr.detectChanges();
    });

    this.api.getDepartures().subscribe((resp: any) => {
      this.departures = resp?.slice(0, 6) ?? [];
      this.cdr.detectChanges();
    });
  }
}