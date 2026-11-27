import Header from './components/Header';
import Card from './components/Card';
import { welcomeUser } from './services/welcome';

function App() {
  function handleLogin() {
    alert(welcomeUser());
  }

  return (
    <>
      <Header />
      <Card onLogin={handleLogin} />
    </>
  );
}

export default App;