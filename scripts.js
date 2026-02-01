const busyLogins = ['admin', 'user', 'test'];

document.getElementById('registrationForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const login = document.getElementById('username').value;
    const pass1 = document.getElementById('password').value;
    const pass2 = document.getElementById('confirmPassword').value;
    
 
    document.getElementById('username-error').style.display = 'none';
    document.getElementById('password-error').style.display = 'none';
    
    let ok = true;
    if (busyLogins.includes(login.toLowerCase())) {
        document.getElementById('username-error').style.display = 'block';
        ok = false;
    }
    
   
    if (pass1 !== pass2) {
        document.getElementById('password-error').style.display = 'block';
        ok = false;
    }
    
    
    if (ok) {
        alert('Вы успешно зарегистрированы!');
        this.reset();
    }
});