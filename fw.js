var frameworks=[
    {id:1,name:"django",lang:"python",side:"server",rating:5},
    {id:2,name:"asp.net",lang:"c#",side:"server",rating:3},
    {id:3,name:"flask",lang:"python",side:"server",rating:3.5},
    {id:4,name:"spring",lang:"java",side:"server",rating:4},
    {id:1,name:"laravel",lang:"php",side:"server",rating:5},
    {id:1,name:"angular",lang:"js",side:"client",rating:4.5},
    {id:1,name:"react",lang:"js",side:"client",rating:4.5}
    
]
// print names of every fws
// frameworks.forEach(item=>console.log(item.name))

// print names of every serverside fws
// frameworks.filter(item=>item.side=='server').forEach(item=>console.log(item.name ))

// print names of fws based on python
// frameworks.filter(item=>item.lang=='python').forEach(item=>console.log(item.name ))

// find mostpopular fws and print its name
// res=frameworks.reduce((prev,item)=>prev.rating>item.rating?prev:item)
// console.log(res.name)