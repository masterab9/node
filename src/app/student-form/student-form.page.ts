import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonContent, IonHeader, IonTitle, IonToolbar, IonGrid, IonRow, IonItem, 
  IonLabel, IonInput, IonButton, IonList, IonListHeader, IonRadioGroup, 
  IonRadio, IonSelect, IonSelectOption 
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.page.html',
  styleUrls: ['./student-form.page.scss'],
  standalone: true,
  imports: [
    IonContent, IonHeader, IonTitle, IonToolbar,
    IonGrid, IonRow, IonItem, IonLabel, IonInput, IonButton,
    IonList, IonListHeader, IonRadioGroup, IonRadio,
    IonSelect, IonSelectOption, FormsModule, CommonModule
  ]
})
export class StudentFormPage {

  constructor(private router: Router) { }

  submitForm(
    nameInput: IonInput,
    emailInput: IonInput,
    addressInput: IonInput,
    birthdateInput: IonInput,
    rollInput: IonInput,
    genderInput: IonRadioGroup,
    courseInput: IonSelect,
    hobbiesInput: IonSelect
  ) {
    const studentData = {
      name: nameInput.value,
      email: emailInput.value,
      address: addressInput.value,
      birthdate: birthdateInput.value,
      rollnumber: rollInput.value,
      gender: genderInput.value,
      course: courseInput.value,
      hobbies: hobbiesInput.value
    };

    this.router.navigate(['/student-details'], { queryParams: studentData });
  }
}
