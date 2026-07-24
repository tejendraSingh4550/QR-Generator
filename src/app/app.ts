import { Component, ViewChild, ElementRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { QRCodeComponent } from 'angularx-qrcode';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, QRCodeComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  qrData: string = '';

  downloadQR() {
    const canvas = document.querySelector('canvas');
    if (canvas) {
      const link = document.createElement('a');
      link.download = 'qrcode.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    }
  }
}