import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, HttpClientModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  
  usuario = '';
  senha = '';
  manterLogado = false;
  mostrarSenha = false;

  loginInvalido = false;
  mensagemErro = '';

  constructor(private router: Router, private http: HttpClient) {}

  @Output() loginSucesso = new EventEmitter<void>();

  alternarSenha() {
    this.mostrarSenha = !this.mostrarSenha;
  }

  fazerLogin() {
    const body = {
      nome: this.usuario,
      senha: this.senha
    };

    this.http.post('http://localhost:3001/login', body).subscribe({
      next: (res: any) => {
        console.log('Login autorizado!', res);

        this.loginInvalido = false;

        // Se quiser armazenar o usuário:
        if (this.manterLogado) {
          localStorage.setItem('usuario', JSON.stringify(res));
        }

        // Emite evento (se usado pelos pais)
        this.loginSucesso.emit();

        // Redireciona
        this.router.navigate(['/home']);
      },
      error: (err) => {
        this.loginInvalido = true;

        // A API retorna: { message: "Texto do erro" }
        this.mensagemErro = err?.error?.message || 'Erro ao tentar fazer login.';

        setTimeout(() => {
          this.loginInvalido = false;
        }, 3000);
      }
    });
  }
}
