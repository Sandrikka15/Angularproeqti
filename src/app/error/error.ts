import { Component } from '@angular/core';
import { Router, RouterModule } from "@angular/router";

@Component({
  selector: 'app-error',
  imports: [RouterModule],
  templateUrl: './error.html',
  styleUrl: './error.css',
})
export class Error {

  constructor(private router : Router){}




  goToHome(){
      this.router.navigateByUrl("/home")
      // this.router.navigate(["/home"])
  }
}
