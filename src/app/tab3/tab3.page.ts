import { Component } from '@angular/core';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss']
})
export class Tab3Page {

  contactForm = {
    name: '',
    email: '',
    message: ''
  };

  constructor(private alertController: AlertController) {}

  openEmail() {
    window.open('mailto:jhon@email.com');
  }

  openPhone() {
    window.open('tel:+15551234567');
  }

  openLinkedIn() {
    window.open('https://linkedin.com/in/jhon', '_blank');
  }

  openGitHub() {
    window.open('https://github.com/jhon', '_blank');
  }

  async sendMessage() {
    if (!this.contactForm.name || !this.contactForm.email || !this.contactForm.message) {
      const alert = await this.alertController.create({
        header: 'Error',
        message: 'Por favor completa todos los campos.',
        buttons: ['OK']
      });
      await alert.present();
      return;
    }

    const alert = await this.alertController.create({
      header: '¡Mensaje enviado!',
      message: 'Gracias por contactarme. Te responderé pronto.',
      buttons: ['OK']
    });
    await alert.present();

    // Reset form
    this.contactForm = { name: '', email: '', message: '' };
  }
}
