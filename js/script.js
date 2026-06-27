function playSong(){
    const audio = document.getElementById('audio');

    if(audio.paused){
        audio.play();
    }
    else{
        audio.pause();
    }
}

function loginUser(){

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if(email === "" || password === ""){
        alert("Login Unsuccessful");
    }
    else{
        alert("Login Successful");
    }
}

function signupUser(){
    alert('Signup Successful');
}