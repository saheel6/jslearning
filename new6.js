var lotnumber=3

var lottery=new Promise((res,rej)=>{
            let winner=math.floor(math.random()*5+1)
            console.log(winner) 
            if(lotnumber==winner){
                res("i won the lottery")
            }
            else{
                rej("i lose it")
            }
})


lottery.then(result=>console.log(result)).catch(result=>console.log(result))