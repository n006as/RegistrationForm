import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class UserService {
  private apiUrl = "https://localhost:7273/registration";

  constructor(private http: HttpClient) {}

  registerUser(userData: {
    name: string;
    email: string;
    password: string;
  }): Observable<any> {
    return this.http.post(this.apiUrl, userData, {
      headers: {
        "Content-Type": "application/json",
      },
      withCredentials: true,
    });
  }
}
