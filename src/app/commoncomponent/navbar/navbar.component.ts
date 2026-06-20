import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  navbardata:any;
  constructor(private service:NavbarSerice)
  {

  }
  ngOnInit(){
    this.service.navbar().subscribe(Data=>this.navbardata=Data);
    
  }

}
