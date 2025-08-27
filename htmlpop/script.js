var students=[
    {id:1,name:'saheel',age:23,course:'BCA'},
    {id:1,name:'saheel',age:23,course:'BCA'},
    {id:1,name:'saheel',age:23,course:'BCA'},
    {id:1,name:'saheel',age:23,course:'BCA'},
    {id:1,name:'saheel',age:23,course:'BCA'},
]


htmlData=''

students.forEach(item=>{
    htmlData+=`
    <tr>
        <td>${item.id}</td>
        <td>${item.name}</td>
        <td>${item.age}</td>
        <td>${item.id}</td>
</tr>
`


})
console.log(htmlData)
tbd.innerHTML=htmlData