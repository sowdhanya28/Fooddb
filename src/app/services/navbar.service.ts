import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class NavbarService {
  private baseurl="http://localhost:8081/api/v1/navbar"
  navbar():Observable<Navbar[]>{
     return this.http.get<Navbar[]>(this.baseurl);

  }

  constructor(private http:HttpClient) { }
}
