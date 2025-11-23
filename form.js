const submitbtn = document.getElementById('btn');
const form = document.querySelector('form');
const one = document.querySelector('.one');
const two = document.querySelector('.two');
const dismiss = document.getElementById('dismiss');
const email = document.getElementById('mail');
const error = document.querySelector('.error');
let usermail = document.getElementById('usermail');


form.addEventListener('submit',(e)=>{
    e.preventDefault();

    if(email.value=== '') return
    one.classList.add('hidden')
    two.classList.remove('hidden')
    usermail.innerText = email.value;
    email.value = "";
})

dismiss.addEventListener('click',() => {
    one.classList.remove('hidden')
    two.classList.add('hidden')
})

email.addEventListener('keyup',() => {
    
    console.log(email.value)
})