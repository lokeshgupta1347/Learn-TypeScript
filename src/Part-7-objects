const chai={
    name:"lokesh",
    price:25,
    isHot:true

}

let tea:{
    name:string;
    price:number;
    isHot:boolean
}

tea={
    name:"Ginger tea",
    price:25,
    isHot:false

}

type Tea={
    name:string;
    price:number;
    ingredients:string[]
}

const adrakChai:Tea={
    name:"Adrak Chai",
    price:45,
    ingredients:["giner","tea leaves"]
}


type Cup={size:string}
let smallCup:Cup={size:"200ml"}
let bigCup={size:"500ml",material:"steel"}
smallCup=bigCup

type Brew={brewTime:number}
const coffee={brewTime:5,beans:"Arabic"}
const chaiBrew:Brew=coffee


type User={
    username:string;
    password:string
}

const u:User={
    username:"chaicode",
    password:"123"
}

type Item={
    name:"string",
    quantity:number
}
type Address={
    street:string,
    pin:number
}
type Order={
    id:string;
    items:Item[]
    address:Address
}


type Chai={
    name:string,
    price:number,
    isHot:boolean

}

const updateChai=(updates:Partial<Chai>)=>{
    console.log("update chai with",updates);
}

updateChai({price:25})
updateChai({isHot:false})
updateChai({})


type ChaiOrder={
    name?:string,
    quantity?:number
}
const placeOrder=(order:Required<ChaiOrder>)=>{
    console.log(order)
}

placeOrder({
    name:"Masala Chai",
    quantity:2
})


type cHai={
    name:string,
    price:number,
    isHot:boolean,
    ingredients:string[]
}

type BasicChaiInfo=Pick<cHai,"name"|"price">;

const chaiInfo:BasicChaiInfo={
    name:"Lemon Tea",
    price:30
}

type ChaiNew={
     name:string,
    price:number,
    isHot:boolean,
    secretingredients:string

};

type PublciChai=Omit<ChaiNew,"secretingredients">;


