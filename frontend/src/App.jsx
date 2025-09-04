import { useState } from 'react';

function App() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [ isLoggedIn, setIsLoggedIn] = useState(false);


const handleLogin = async (e) => {
  e.preventDefault();
  setMessage('')

  try {
    const response = await fetch('http://localhost:3001/login', {
      method: 'POST',
      headers: {
        'Content-Type' : 'application/json',
      }, 
      body: JSON.stringify({username, password}),
    });
    const data = await response.json();

    if(response.ok) {
      localStorage.setItem('token', data.token);
      setMessage('Login bem-sucedido!');
      setIsLoggedIn(true);
    } else {
      setMessage(data.message);
    }
} catch (error) {
  console.error('Erro na requisição:', error);
  setMessage('Erro ao conetar com o servidor.');
  }
};

const handleLogout = () => {
  localStorage.removeItem('token');
  setIsLoggedIn(false);
  setMessage('Sessão encerrada.');
  setUsername('');
  setPassword('');
}

  if (isLoggedIn) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="p-8 bg-white rounded-lg shadow-md w-full max-w-sm text-center">
          <h1 className="text-2xl font-bold mb-4">Bem-vindo, {username}!</h1>
          <p className="mb-4">Você está logado.</p>
          <button
            onClick={handleLogout} // chama a função de logout
            className="w-full bg-red-500 text-white p-2 rounded-md hover:bg-red-600 transition-colors"
          >
            Sair
          </button>
        </div>
      </div>
    );
  }

  // Se o usuário NÃO estiver logado, mostra o formulário de login
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="p-8 bg-white rounded-lg shadow-md w-full max-w-sm">
        <h1 className="text-2xl font-bold text-center mb-6">Acesso ao Sistema</h1>

        {/* Formulário de login */}
        <form onSubmit={handleLogin}>
          {/* Campo de usuário */}
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">
              Usuário
            </label>
            <input
              id="username"
              type="text"
              value={username} // valor vem do estado
              onChange={(e) => setUsername(e.target.value)} // atualiza o estado ao digitar
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="admin"
              required
            />
          </div>

          {/* Campo de senha */}
          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
              Senha
            </label>
            <input
              id="password"
              type="password"
              value={password} // valor vem do estado
              onChange={(e) => setPassword(e.target.value)} // atualiza o estado ao digitar
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="senha123"
              required
            />
          </div>

          {/* Exibe mensagens de sucesso ou erro */}
          {message && (
            <p className={`text-center mb-4 ${message.includes('sucesso') ? 'text-green-500' : 'text-red-500'}`}>
              {message}
            </p>
          )}

          {/* Botão de login */}
          <div className="flex items-center justify-between">
            <button
              type="submit" // dispara o onSubmit do form
              className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline transition-colors"
            >
              Entrar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default App;