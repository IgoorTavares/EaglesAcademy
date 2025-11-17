// auth.js
// Todas as funções de autenticação da Eagles Labz

// Utilitário simples pra mostrar erros bonitos
function showError(message) {
  alert(message); // se quiser depois a gente troca por modal bonitinho
}

/* ========== CADASTRO ========== */
function signup(event) {
  event.preventDefault();

  const email = document.getElementById("signup-email")?.value.trim();
  const password = document.getElementById("signup-password")?.value;

  if (!email || !password) {
    return showError("Preencha e-mail e senha para continuar.");
  }

  if (password.length < 6) {
    return showError("A senha precisa ter pelo menos 6 caracteres.");
  }

  auth
    .createUserWithEmailAndPassword(email, password)
    .then(() => {
      alert("Conta criada com sucesso! Você já pode entrar.");
      window.location.href = "login.html";
    })
    .catch(error => {
      console.error("Erro no cadastro:", error);
      let msg = "Erro ao criar conta.";

      if (error.code === "auth/email-already-in-use") {
        msg = "Este e-mail já está em uso. Tente fazer login.";
      } else if (error.code === "auth/invalid-email") {
        msg = "E-mail inválido. Confira se digitou corretamente.";
      } else if (error.code === "auth/weak-password") {
        msg = "Senha muito fraca. Use pelo menos 6 caracteres.";
      }

      showError(msg);
    });
}

/* ========== LOGIN ========== */
function login(event) {
  event.preventDefault();

  const email = document.getElementById("login-email")?.value.trim();
  const password = document.getElementById("login-password")?.value;

  if (!email || !password) {
    return showError("Preencha e-mail e senha para continuar.");
  }

  auth
    .signInWithEmailAndPassword(email, password)
    .then(() => {
      // login ok → manda pra área do aluno
      window.location.href = "dashboard.html";
    })
    .catch(error => {
      console.error("Erro no login:", error);
      let msg = "Erro ao entrar. Confira seus dados.";

      if (error.code === "auth/user-not-found") {
        msg = "Usuário não encontrado. Confira o e-mail ou crie uma conta.";
      } else if (error.code === "auth/wrong-password") {
        msg = "Senha incorreta. Tente novamente.";
      } else if (error.code === "auth/invalid-email") {
        msg = "E-mail inválido.";
      }

      showError(msg);
    });
}

/* ========== LOGOUT ========== */
function logout() {
  auth
    .signOut()
    .then(() => {
      window.location.href = "login.html";
    })
    .catch(error => {
      console.error("Erro ao sair:", error);
      showError("Não foi possível sair. Tente novamente.");
    });
}

/* ========== RECUPERAÇÃO DE SENHA ========== */
function resetPassword() {
  const email =
    document.getElementById("login-email")?.value.trim() ||
    prompt("Digite o e-mail cadastrado para recuperar a senha:");

  if (!email) return;

  auth
    .sendPasswordResetEmail(email)
    .then(() => {
      alert(
        "Enviamos um link de recuperação para:\n\n" +
          email +
          "\n\nConfira sua caixa de entrada e o spam."
      );
    })
    .catch(error => {
      console.error("Erro ao enviar e-mail de recuperação:", error);
      let msg = "Erro ao enviar e-mail de recuperação.";

      if (error.code === "auth/user-not-found") {
        msg = "Nenhuma conta encontrada com esse e-mail.";
      } else if (error.code === "auth/invalid-email") {
        msg = "E-mail inválido.";
      }

      showError(msg);
    });
}

/* ========== PROTEÇÃO DE PÁGINAS PRIVADAS ========== */
function protectPage() {
  auth.onAuthStateChanged(user => {
    if (!user) {
      // se não estiver logado → manda pro login
      window.location.href = "login.html";
    }
  });
}

// (opcional) se você quiser mostrar o e-mail do usuário logado no dashboard,
// pode usar algo assim dentro do onAuthStateChanged:
/*
auth.onAuthStateChanged(user => {
  if (user) {
    const span = document.getElementById("user-email");
    if (span) span.textContent = user.email;
  }
});
*/
