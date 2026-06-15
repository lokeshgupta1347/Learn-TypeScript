type CoffeeOrder=
{   type:string;
    sugar:number;
    strong:boolean}

// function makeCoffee(order:{type:string;sugar:number;strong:boolean}){
//     console.log(order);
// }

// function serveCoffee(order:{type:string;sugar:number;strong:boolean}){
//     console.log(order);
// }

function makeCoffee(order:CoffeeOrder){
    console.log(order);
}

function serveCoffee(order:CoffeeOrder){
    console.log(order);
}

type TeaRecipe={
    water:number;
    milk:number
}

// interface TeaRecipe{
//     water:number;
//     milk:number
// }

// class MasalaChai implements TeaRecipe{
//     water=100;
//     milk=50;
// }


// type CupSize ="small" | "large"

interface CupSize {
   size: "small" | "large"
}

class Chai implements CupSize{
    size: "small" | "large"="large"

}

// type Response={ok:true} | {ok:false}
// class myRes implements Response{
//     ok:boolean=true;
// }

type TeaType="masala" | "ginger" | "lemon"   //literals typees

type BaseChai={teaLeaves:number}
type Extra={masala:number}

type MasalaChai=BaseChai & Extra

const cup:MasalaChai={
    teaLeaves:2,
    masala:1
}

type User={
    username:string,
    bio?:string
}

const u1:User={username:"Lokesh"}
const u2:User={username:"Ram" , bio:"aa gaye"}

type Config={
    readonly appName:string
    version:number
}

const cfg:Config={
    appName:"Masterji",
    version:1
}

// cfg.appName="Lokesh"  