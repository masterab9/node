import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonCard, IonCardContent, IonCardTitle, IonCardSubtitle } from '@ionic/angular/standalone';

@Component({
  selector: 'app-student-details',
  templateUrl: './student-details.page.html',
  styleUrls: ['./student-details.page.scss'],
  standalone: true,
  imports: [
    IonContent, IonHeader, IonTitle, IonToolbar,
    IonCard, IonCardContent, IonCardTitle, IonCardSubtitle,
    CommonModule, FormsModule
  ]
})
export class StudentDetailsPage {
  student: any = {};

  constructor(private route: ActivatedRoute) {
    this.route.queryParams.subscribe(params => {
      if (params) {
        this.student = params;
      }
    });
  }
}
