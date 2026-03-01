import { bootstrapApplication } from "@angular/platform-browser";
import { AppFormComponent } from "./app/components/registration/registration-form.components";
import { provideHttpClient } from "@angular/common/http";
// после импортов принято добавлять пустую строку, например у меня ИДЕ по умолчанию сворачивает все импорты, а в твоем кейсе нет)
bootstrapApplication(AppFormComponent, { providers: [provideHttpClient()] }).catch(e => console.error(e));
