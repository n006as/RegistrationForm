import { bootstrapApplication } from "@angular/platform-browser";
import { AppFormComponent } from "./app/components/registration/registration-form.components";
import { provideHttpClient } from "@angular/common/http";
bootstrapApplication(AppFormComponent, { providers: [provideHttpClient()] }).catch(e => console.error(e));
