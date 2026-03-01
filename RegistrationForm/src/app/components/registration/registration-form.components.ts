import { Component, ChangeDetectorRef } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UserService } from "../../services/user.service";

@Component({
  selector: "app-registration-form",
  standalone: true, // мелочь, но с 19 ангуляра можно не добавлять standalone: true, так как это режим по умолчанию)) можно оставить для ясности
  //особенно если проект скажем переходит с модулей на стандалон, но для новых можно не писать) но опять же, это холиварный вопрос, и часто оставляют
  //для ясности, главное понять что с 19 ангуляра если не задать standalone то он будет по умолчанию true
  imports: [FormsModule],
  templateUrl: "./registration-form.components.html",
  styleUrl: "./registration-form.components.scss",
})
export class AppFormComponent {
  name: string = ""; // для обучающего проекта ок, но в будущем старайся модификаторы доступа добавлять, public, private, protected
  email: string = "";
  password: string = "";
  message: string = "";

  constructor( // пока забей, но у ангуляра есть новый способ инжектировать зависимости, через inject(), как дойдешь до этой темы поймешь)
    private userService: UserService,
    private cdr: ChangeDetectorRef, //ниже описал, эта зависимость почти всегда указывает на проблему в коде)
  ) {}

  register() {
    const userData = { //по сути у тебя нет типизации, лучше сделать интерфейс типа RegisterUserRequest и его использовать, это будет намного лучше
      name: this.name,
      email: this.email,
      password: this.password,
    };
    if (!userData.name || !userData.email || !userData.password) {
      this.message = "Заполните все поля";
    } else if (userData.password.length < 8) {
      this.message = "Пароль должен содержать не менее 8 символов";
    } else {
      try { //вот этот try по сути тут не нужен, так как он точно ничего не поймает, если у тебя будет ошибка в запросе, она попадет в error: (error) => { где у тебя уже есть код))
        this.userService.registerUser(userData).subscribe({
          next: (response) => {
            this.message = "Пользователь успешно зарегистрирован";
            this.cdr.detectChanges(); //вот это странно, ручной вызов чендж детекшена тут выглядит однозначно лишний,
            // само по себе this.cdr.detectChanges(); чаще всего говорит о проблеме в коде, поймешь когда разберешься с механизмом чендж детекшена))
          },
          error: (error) => {
            this.message = "Пользователь с такой почтой уже зарегистрирован"; // тут для простоты ок, но по идее ошибка может быть и по другой причине)
            this.cdr.detectChanges(); //тоже странно
          },
        });
        this.name = ""; //бизнесовый вопрос, но очистка идет всегда, возможно стоит обнулять только при успешном запросе))
        this.email = "";
        this.password = "";
      } catch (error) {
        console.log(error);
      }
    }
  }
}
