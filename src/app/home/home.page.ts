import { Component } from '@angular/core';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  birthDate: string = '';
  totalDays: number | null = null;
  totalHours: number | null = null;
  totalMinutes: number | null = null;

  constructor(private alertController: AlertController) {}

  async calcularDias() {
    if (!this.birthDate) {
      await this.mostrarAlerta('Error', 'Por favor, selecciona una fecha de nacimiento.');
      return;
    }

    const fechaNacimiento = new Date(this.birthDate);
    // Limpiar las horas para evitar problemas de desfase horario al comprar
    fechaNacimiento.setHours(0, 0, 0, 0);
    const fechaActual = new Date();

    if (fechaNacimiento > fechaActual) {
      this.totalDays = null;
      this.totalHours = null;
      this.totalMinutes = null;
      await this.mostrarAlerta(
        'Fecha Inválida',
        'No puedes calcular días para una fecha futura. ¡Aún no viajas en el tiempo!'
      );
      return;
    }

    const diferenciaMs = fechaActual.getTime() - fechaNacimiento.getTime();
    
    // Convert ms to days
    this.totalDays = Math.floor(diferenciaMs / (1000 * 60 * 60 * 24));
    
    // Curiosidades
    this.totalHours = Math.floor(diferenciaMs / (1000 * 60 * 60));
    this.totalMinutes = Math.floor(diferenciaMs / (1000 * 60));
  }

  async mostrarAlerta(header: string, message: string) {
    const alert = await this.alertController.create({
      header,
      message,
      buttons: ['OK'],
    });
    await alert.present();
  }
}
