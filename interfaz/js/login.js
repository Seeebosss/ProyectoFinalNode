window.onload = init;

function init() {
    document.querySelector('.btn-primary').addEventListener('click', login);
}

function login() {
    var mail = document.getElementById('input-mail').value;
    var pass = document.getElementById('input-password').value;

    console.log(mail, pass);

    axios({
        method: 'post',
        url: 'http://localhost:3000/admin/login',
        data: {
            correo: mail,
            password: pass
        }
    }).then(function(res) {
        console.log(res);
    }).catch(function(err) {
        console.log(err);
    });
}