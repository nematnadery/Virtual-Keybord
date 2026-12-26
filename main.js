let colors = document.querySelectorAll('.color-dot')
let keys = document.querySelectorAll('.key')
let keyboardScreen = document.getElementById('keyboardScreen')

document.addEventListener('keyup', function(event){
    console.log(event);
    
    appendValueToDom(event)
    let userEventKevy = event.key.toUpperCase()
    let mainUserKey = document.getElementById(userEventKevy)    
    mainUserKey.classList.add('hit')
    function removeHit(){
        mainUserKey.classList.remove('hit')
    }
    setTimeout(removeHit ,100)
})
colors.forEach(function(item){

    item.addEventListener('click', function(event){
        let primary = event.target.dataset.primary
        let secondary = event.target.dataset.secondary
        let glow = event.target.dataset.glow

        document.documentElement.style.setProperty('--primary-color', primary)
        document.documentElement.style.setProperty('--secondary-color', secondary)
        document.documentElement.style.setProperty('--glow-color', glow)
    })
})

function appendValueToDom(event){
    
    if(event.which == 8){
        keyboardScreen.textContent = keyboardScreen.textContent.slice(0, -1)
        return
    }else if (event.which == 27 || event.which == 20 || event.which == 9 || event.which == 16 || event.which == 17 || event.which == 18 || event.which == 13){
        keyboardScreen.textContent = keyboardScreen.textContent
        return
    }
    
    keyboardScreen.textContent += event.key
    
}
