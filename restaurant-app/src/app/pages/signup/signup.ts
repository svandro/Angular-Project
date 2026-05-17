import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './signup.html',
  styleUrl: './signup.css'
})
export class Signup {

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  private playAudio(soundPath: string): void {
    const audio = new Audio();
    audio.src = soundPath;
    audio.load();
    audio.play()
  }

  signup(event: Event) {
    event.preventDefault();

    const userData = {
      firstName: (document.getElementById('firstname') as HTMLInputElement)['value'],
      lastName: (document.getElementById('lastname') as HTMLInputElement)['value'],
      email: (document.getElementById('email') as HTMLInputElement)['value'],
      phoneNumber: (document.getElementById('phone') as HTMLInputElement)['value'],
      password: (document.getElementById('password') as HTMLInputElement)['value']
    };

    this.authService.register(userData).subscribe({
      next: () => {
        this.playAudio('assets/sounds/success.mp3');
        Swal.fire({
          icon: 'success',
          title: 'წარმატება',
          text: 'რეგისტრაცია წარმატებით დასრულდა!',
        }).then(() => {
          this.router.navigate(['/login']);
        });
      },
      error: () => {
        this.playAudio('assets/sounds/error.mp3');
        Swal.fire({
          icon: 'warning',
          title: 'შეცდომა',
          text: 'შეცდომა რეგისტრაციისას.',
        });
      }
    });
  }
}
