import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Api } from '../services/api';

@Component({
  selector: 'app-train-detail',
  imports: [RouterLink],
  templateUrl: './details.html',
  styleUrl: './details.css'
})
export class TrainDetail implements OnInit {

  train: any = null;
  vagons: any[] = [];
  loading = true;
  objectKeys = Object.keys;

  constructor(
    private api: Api,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.api.getTrainById(id).subscribe((resp: any) => {
      this.train = resp;
      this.loading = false;
      this.cdr.detectChanges();
    });

    this.api.getVagons().subscribe((resp: any) => {
      this.vagons = (resp ?? []).filter((v: any) => v.trainId === id);
      this.cdr.detectChanges();
    });
  }
}