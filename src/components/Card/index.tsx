import Button from '../Button';
import './styles.css';

interface CardProps {
  onLogin: () => void;
}

function Card({ onLogin }: CardProps) {
  return (
    <div className="card">
      <h2>Bem-vindo ao DIO Bank</h2>

      <p>Faça login para acessar sua conta.</p>

      <div className="login-form">
        <input
          type="email"
          placeholder="Digite seu e-mail"
        />

        <input
          type="password"
          placeholder="Digite sua senha"
        />

        <Button onClick={onLogin}>
          Entrar
        </Button>
      </div>
    </div>
  );
}

export default Card;