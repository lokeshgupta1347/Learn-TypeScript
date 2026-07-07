const flavours:string[]=["masala","adrak"]
const price:number[]=[12,45,24,56]

const rating:Array<number>=[4,6,3,6,]

type Chai={
    name:string;
    price:number;
}

const menu:Chai[]=[
    {
    name:"masala",
    price:25
}
]
menu.push({
    name:"kadak",
    price:16
})

const cities:readonly string[]=["mahoba","delhi","lucknow"]

// cities.push("mumbai")

const table:number[][]=[
    [1,2,3],
    [4,5,6],
    [6,7,8]
]

let chaiTuple:[string,number]; // tuple
chaiTuple=["masala",20]
// chaiTuple=[20,"mamsala"]

let userInfo:[string,number,boolean?]
userInfo=["hitest",100]
userInfo=["lokesh",200,true]

const location:readonly [number,number]=[28.66,32.22]

const chaiItems:[name:string,price:number]=["masala",25]// named tuple


enum CupSize {
    small,
    medium,
    large
}

const size=CupSize.medium

enum Status {
    pending=100,
    served,  //101
    cancelled  //102
}

enum ChaiType {
    Masala="masala",
    Ginger="giner"
}
function makeChai(type:ChaiType){
    console.log(`Making : ${type}`)
}

makeChai(ChaiType.Ginger)
// makeChai("masala")

enum RandomEnum{
    ID=1,
    Name="Chai"
}

const enum Sugars {
    low=1,
    medium=2,
    high=3
}

const s=Sugars.high

let t:[string,number]=["chai",10]
t.push("extra")