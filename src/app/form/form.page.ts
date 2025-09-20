import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButton,
  IonItem,
  IonLabel,
  IonInput,
} from '@ionic/angular/standalone';
import { Router } from '@angular/router';

@Component({
  selector: 'app-form',
  templateUrl: './form.page.html',
  styleUrls: ['./form.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButton,
    IonItem,
    IonLabel,
    IonInput,
  ],
})
export class FormPage {
  count = 0;

  constructor(private router: Router) {}

  increment() {
    this.count++;
  }

  submitForm(
    name: string | number | null | undefined,
    email: string | number | null | undefined
  ) {
    // Convert to string safely
    const nameStr = (name ?? '').toString();
    const emailStr = (email ?? '').toString();

    this.router.navigate(['/display'], {
      queryParams: {
        name: nameStr,
        email: emailStr,
      },
    });
  }
}
