import { useState } from "react";
import "./LoginPage.css";

const USERS_KEY = "de_roadmap_users";

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || {};
  } catch {
    return {};
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export default function LoginPage({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Preencha todos os campos.");
      return;
    }

    const users = getUsers();
    const user = users[email.toLowerCase()];

    if (!user || user.password !== password) {
      setError("E-mail ou senha incorretos.");
      return;
    }

    onLogin({ name: user.name, email: email.toLowerCase() });
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!name.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
      setError("Preencha todos os campos.");
      return;
    }

    if (password.length < 6) {
      setError("A senha deve ter pelo menos 6 caracteres.");
      return;
    }

    if (password !== confirmPassword) {
      setError("As senhas não coincidem.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Digite um e-mail válido.");
      return;
    }

    const users = getUsers();
    if (users[email.toLowerCase()]) {
      setError("Este e-mail já está cadastrado.");
      return;
    }

    users[email.toLowerCase()] = {
      name: name.trim(),
      password,
      createdAt: new Date().toISOString(),
    };
    saveUsers(users);

    setSuccess("Conta criada com sucesso! Faça login.");
    setIsRegister(false);
    setName("");
    setPassword("");
    setConfirmPassword("");
  };

  const handleResetPassword = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!email.trim()) {
      setError("Digite seu e-mail.");
      return;
    }

    if (!newPassword.trim() || !confirmNewPassword.trim()) {
      setError("Preencha a nova senha e a confirmação.");
      return;
    }

    if (newPassword.length < 6) {
      setError("A nova senha deve ter pelo menos 6 caracteres.");
      return;
    }

    if (newPassword !== confirmNewPassword) {
      setError("As senhas não coincidem.");
      return;
    }

    const users = getUsers();
    const user = users[email.toLowerCase()];

    if (!user) {
      setError("E-mail não encontrado.");
      return;
    }

    users[email.toLowerCase()].password = newPassword;
    saveUsers(users);

    setSuccess("Senha redefinida com sucesso! Faça login.");
    setMode("login");
    setNewPassword("");
    setConfirmNewPassword("");
  };

  const switchMode = (newMode) => {
    setMode(newMode);
    setError("");
    setSuccess("");
    setName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setNewPassword("");
    setConfirmNewPassword("");
  };

  const icon = mode === "register" ? "📝" : mode === "forgot" ? "🔑" : "🔐";
  const subtitle =
    mode === "register"
      ? "Crie sua conta para começar"
      : mode === "forgot"
      ? "Redefina sua senha"
      : "Entre para acompanhar seu progresso";

  const handleSubmit =
    mode === "register"
      ? handleRegister
      : mode === "forgot"
      ? handleResetPassword
      : handleLogin;

  return (
    <div className="login-page">
      <div className="login-bg-glow" />

      <div className="login-card">
        <div className="login-header">
          <div className="login-icon-circle">
            <span className="login-icon">{icon}</span>
          </div>
          <p className="login-label">ROTEIRO DE ESTUDOS</p>
          <h1 className="login-title">Engenheiro de Dados</h1>
          <p className="login-subtitle">{subtitle}</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {error && (
            <div className="login-alert error">
              <span className="login-alert-icon">!</span>
              {error}
            </div>
          )}
          {success && (
            <div className="login-alert success">
              <span className="login-alert-icon">✓</span>
              {success}
            </div>
          )}

          {mode === "register" && (
            <div className="login-field">
              <label className="login-field-label">Nome completo</label>
              <input
                type="text"
                className="login-input"
                placeholder="Seu nome"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
              />
            </div>
          )}

          <div className="login-field">
            <label className="login-field-label">E-mail</label>
            <input
              type="email"
              className="login-input"
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </div>

          {mode === "login" && (
            <div className="login-field">
              <label className="login-field-label">Senha</label>
              <input
                type="password"
                className="login-input"
                placeholder="Sua senha"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
              <button
                type="button"
                className="login-forgot-btn"
                onClick={() => switchMode("forgot")}
              >
                Esqueci minha senha
              </button>
            </div>
          )}

          {mode === "register" && (
            <>
              <div className="login-field">
                <label className="login-field-label">Senha</label>
                <input
                  type="password"
                  className="login-input"
                  placeholder="Mínimo 6 caracteres"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
                />
              </div>
              <div className="login-field">
                <label className="login-field-label">Confirmar senha</label>
                <input
                  type="password"
                  className="login-input"
                  placeholder="Repita a senha"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  autoComplete="new-password"
                />
              </div>
            </>
          )}

          {mode === "forgot" && (
            <>
              <div className="login-field">
                <label className="login-field-label">Nova senha</label>
                <input
                  type="password"
                  className="login-input"
                  placeholder="Mínimo 6 caracteres"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  autoComplete="new-password"
                />
              </div>
              <div className="login-field">
                <label className="login-field-label">Confirmar nova senha</label>
                <input
                  type="password"
                  className="login-input"
                  placeholder="Repita a nova senha"
                  value={confirmNewPassword}
                  onChange={(e) => setConfirmNewPassword(e.target.value)}
                  autoComplete="new-password"
                />
              </div>
            </>
          )}

          <button type="submit" className="login-submit-btn">
            {mode === "register"
              ? "Criar conta"
              : mode === "forgot"
              ? "Redefinir senha"
              : "Entrar"}
          </button>
        </form>

        <div className="login-footer">
          {mode === "forgot" ? (
            <>
              <span className="login-footer-text">Lembrou a senha?</span>
              <button className="login-switch-btn" onClick={() => switchMode("login")}>
                Voltar ao login
              </button>
            </>
          ) : (
            <>
              <span className="login-footer-text">
                {mode === "register" ? "Já tem uma conta?" : "Não tem uma conta?"}
              </span>
              <button className="login-switch-btn" onClick={() => switchMode(mode === "register" ? "login" : "register")}>
                {mode === "register" ? "Fazer login" : "Cadastre-se"}
              </button>
            </>
          )}
        </div>
      </div>

      <div className="login-techs">
        <span>SQL</span>
        <span>Python</span>
        <span>Airflow</span>
        <span>Docker</span>
        <span>dbt</span>
        <span>Spark</span>
        <span>BigQuery</span>
        <span>Kafka</span>
      </div>
    </div>
  );
}
