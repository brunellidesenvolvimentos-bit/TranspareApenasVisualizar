document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');

    loginForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const loginInput = document.getElementById('login').value;
        const password = document.getElementById('password').value;

        // --- LÓGICA DE AUTENTICAÇÃO LOCAL (VIA LOCALSTORAGE) ---
        const db = JSON.parse(localStorage.getItem('appDatabase'));
        const user = db.users.find(u => u.login === loginInput && u.password === password);

        if (user) {
            // Salva o usuário encontrado na sessão local
            localStorage.setItem('loggedInUser', JSON.stringify(user));

            // Redireciona para a página correta com base no perfil
            if (user.role === 'admin') {
                window.location.href = 'admin.html';
            } else {
                window.location.href = 'setores.html';
            }
        } else {
            // Erro no login
            alert('Erro: Nome de usuário ou senha inválidos.');
        }
    });
});