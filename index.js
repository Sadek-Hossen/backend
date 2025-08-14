const mydata = function(name,age){
   return{
     name:'Sadek hossen',
    age:20,
    myfun:function(){
        console.log(this.name, this.age) //returning glubuly name object and age
        
    },
    parantInfo:{
        name:'samsul alum',
        age:50,
        addrs:function(){
            console.log(this.name,this.age)// returning just parantInfo.name=Shmasul alom
        }
    },
    motherInfo:[
            {
            name:'khaleda begom',
            age:40,
            momAdd:function(){
                console.log(this.name,this.age)// returning just motherInfo.name:Khaleda begom ane age: 40
            }
             },
           {
            name:"jahedul islam",
            age:33,
            jaddInfo:function(){
            console.log(this.name,this.age) // returning just name:jahedul islam age:33
            }
           }
    ]
   }
}
const data =mydata()
data.myfun();
data.parantInfo.addrs();
data.motherInfo[0].momAdd();
data.motherInfo[1].jaddInfo()


// output is :
// Sadek hossen 20
// samsul alum 50
// khaleda begom 40
// jahedul islam 33

