
let mood='login'

function move(){
if(mood=='login'){
    document.getElementById('in').classList.add('in');
document.getElementById('up').classList.add('up');
document.getElementById('up').classList.remove('upto');
document.getElementById('sign-up-right').classList.add('upbutton');
document.getElementById('sign-up-right').classList.remove('inbutton');
document.getElementById('sign-up-right').style.background='linear-gradient(to right, #512da8,#0236af)';
document.getElementById('sign-up-right').style.borderRadius='0 130px 130px 0';
document.getElementById('sign-up-right').innerHTML=`
            <h2>welcome Back</h2>
            <p>enter your personal details to use all of site features </p>
            <button type="submit" onclick='move()'  >sgin in</button>`;
            mood='sign'
}
else if(mood=='sign'){
document.getElementById('in').classList.remove('in');
document.getElementById('up').classList.add('upto');
document.getElementById('sign-up-right').classList.add('inbutton');
document.getElementById('sign-up-right').style.background='linear-gradient(to right, #512da8,#3602af)';
document.getElementById('sign-up-right').style.borderRadius=' 130px 0  0 130px ';
document.getElementById('sign-up-right').innerHTML=`
            <h2>Hello,friend</h2>
            <p>register with  your personal details to use all of site features </p>
            <button type="submit" onclick='move()' >sgin up</button>`
            mood='login'

}
}

