document.getElementById('loginForm').addEventListener('submit', function(e){
    e.preventDefault();
    const usuario = document.getElementById('usuario').value.trim();
    const password = document.getElementById('password').value.trim();
    if(usuario === "" || password === "") {
        document.getElementById('mensaje').textContent = "Ingrese usuario y contraseña.";
        return;
    }
    document.getElementById('mensaje').style.color = 'green';
    document.getElementById('mensaje').textContent = `Bienvenido, ${usuario}!`;
});
