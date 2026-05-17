import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  private playAudio(soundPath: string): void {
    const audio = new Audio();
    audio.src = soundPath;
    audio.load();
    audio.play().catch(error => {
      console.warn('Audio playback was prevented or file not found:', error);
    });
  }

  signin(event: Event) {
    event.preventDefault();

    const phone = (document.getElementById('tel') as HTMLInputElement)['value'];
    const password = (document.getElementById('password') as HTMLInputElement)['value'];

    if (!phone.trim() || !password.trim()) {
      this.playAudio('assets/sounds/error.mp3');

      Swal.fire({
        icon: 'warning',
        title: 'შეცდომა',
        text: 'გთხოვთ შეავსოთ ყველა აუცილებელი ველი!',
      });
      return;
    }

    this.authService.login(phone, password).subscribe({
      next: (response: any) => {
        const token = response?.token || response;
        localStorage.setItem('authToken', token);
        localStorage.setItem('phoneNumber', phone);

        this.playAudio('assets/sounds/success.mp3');

        Swal.fire({
          icon: 'success',
          title: 'წარმატება',
          text: 'ავტორიზაცია წარმატებულია!',
          timer: 1500,
          showConfirmButton: false
        }).then(() => {
          this.router.navigate(['/home']);
        });
      },
      error: () => {
        this.playAudio('assets/sounds/error.mp3');
        Swal.fire({
          icon: 'error',
          title: 'შეცდომა',
          text: 'მონაცემები არასწორია',
        });
      }
    });
  }
}
