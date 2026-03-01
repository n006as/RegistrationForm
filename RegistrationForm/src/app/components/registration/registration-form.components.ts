import { Component, ChangeDetectorRef } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UserService } from "../../services/user.service";

@Component({
  selector: "app-registration-form",
  standalone: true,
  imports: [FormsModule],
  templateUrl: "./registration-form.components.html",
  styleUrl: "./registration-form.components.scss",
})
export class AppFormComponent {
  name: string = "";
  email: string = "";
  password: string = "";
  message: string = "";

  constructor(
    private userService: UserService,
    private cdr: ChangeDetectorRef,
  ) {}

  register() {
    const userData = {
      name: this.name,
      email: this.email,
      password: this.password,
    };
    if (!userData.name || !userData.email || !userData.password) {
      this.message = "Заполните все поля";
    } else if (userData.password.length < 8) {
      this.message = "Пароль должен содержать не менее 8 символов";
    } else {
      try {
        this.userService.registerUser(userData).subscribe({
          next: (response) => {
            this.message = "Пользователь успешно зарегистрирован";
            this.cdr.detectChanges();
          },
          error: (error) => {
            this.message = "Пользователь с такой почтой уже зарегистрирован";
            this.cdr.detectChanges();
          },
        });
        this.name = "";
        this.email = "";
        this.password = "";
      } catch (error) {
        console.log(error);
      }
    }
  }
}
