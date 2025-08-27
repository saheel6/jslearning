function display(e){
    result.value+=e.target.value
}


function solution(){
    res=result.value
    result.value=eval(res)
}


function clearscr(){
    result.value=''
}

function backspace(){
    result.value-=e.target.value.pop()
}