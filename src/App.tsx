import React, { useState } from 'react';
import './App.css';
import { EmailService } from './services/EmailService';

function App() {
  const [destinatario, setDestinatario] = useState('');
  const [assunto, setAssunto] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [sucesso, setSucesso] = useState(false);
  const [erro, setErro] = useState('');

  const handleEnviar = async () => {
    setErro('');
    setSucesso(false);

    if (!destinatario || !assunto || !mensagem) {
      setErro('Preencha todos os campos.');
      return;
    }

    const emailService = new EmailService();
    try {
      await emailService.enviar(destinatario, assunto, mensagem);
      setSucesso(true);
    } catch (e) {
      console.error(e);
      setErro('Falha ao enviar o e‑mail.');
    }
  };

  return (
    <div className="App">
      <h1>Enviar E-mail</h1>

      <div>
        <label>E‑mail do destinatário</label><br />
        <input
          type="email"
          value={destinatario}
          onChange={e => setDestinatario(e.target.value)}
          placeholder="ex: lucas@exemplo.com"
        />
      </div>

      <div>
        <label>Assunto</label><br />
        <input
          type="text"
          value={assunto}
          onChange={e => setAssunto(e.target.value)}
          placeholder="Boas-vindas"
        />
      </div>

      <div>
        <label>Mensagem</label><br />
        <textarea
          value={mensagem}
          onChange={e => setMensagem(e.target.value)}
          placeholder="Olá, Lucas!"
          rows={5}
        />
      </div>

      <button onClick={handleEnviar}>Enviar</button>

      {sucesso && <p style={{ color: 'green' }}>E‑mail enviado com sucesso!</p>}
      {erro && <p style={{ color: 'red' }}>{erro}</p>}
    </div>
  );
}

export default App;