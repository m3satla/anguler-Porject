import { Component, OnInit } from '@angular/core';
import { RouterOutlet,Router,ActivatedRoute } from '@angular/router';
import { NavbarComponent } from "./navbar/navbar.component";
import { FooterComponent } from './footer/footer.component';
import { RegisterComponent } from './register/register.component';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit{
  showheader: boolean = false;

  title = 'end-project';
  constructor( 
    private router:Router,
    private activeRoute: ActivatedRoute
  ){}
  ngOnInit(): void {
    this.router.events.subscribe(()=>{
      const route = this.activeRoute.snapshot.firstChild;
      this.showheader=route?.data['showheader']?? false;
    })
  }
}
