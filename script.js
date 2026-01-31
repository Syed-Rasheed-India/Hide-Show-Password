let input = document.getElementById('inpt');
let btn = document.getElementById('passBtn');

btn.addEventListener('click',()=>{
    
    if(input.type === "password"){
        input.type = "text";
        btn.innerText = "Hide"
    }else{
        input.type = "password";
        btn.innerText = "Show"
    }
})





