function getChai(kind:string | number){
    if(typeof kind==="string"){
        return `Making ${kind} chai..`
    }

    return `Chai order : ${kind}`
}


function serveChai(msg?:string){
    if(msg){
        return `Serving ${msg}`
    }

    return `Serving default masala chai `
}

function orderCoffee(size:"small" | "medium" | "large" | number){
    if(size==="small"){
        return `small extra chai..`
    }
    if(size==="medium" || "large"){
        return `make extra chai..`
    }


    return `chai order ${size}`
}

class hot{
    serve(){
        return `serving hot coffee`
    }
}

class cold{
    serve(){
        return `serving cold coffee`
    }
}

function serve(coffee:hot | cold){
    if(coffee instanceof hot){
        return coffee.serve()
    }
}

type coffeeOder={
    type:string,
    sugar:number
}

function iscoffeeOrder(obj:any):obj is coffeeOder{
    return (
        typeof obj==="object" && 
        typeof obj.type==="string" &&
        typeof obj.sugar==='number'
    )
}

function serveCoffee(item:coffeeOder | string){
    if(iscoffeeOrder(item)){
        return `serving ${item.type} coffee with ${item.sugar} sugar`
    }

    return `serving custom coffee ${item}`
}

type dosa={type:"plain",quantity:number}
type burger={type:"veg",price:number}
type chaat={type:"aalu",spicelevel:number}

type fastfood=dosa | burger | chaat


function makefastfood(order:fastfood){
    switch (order.type){
        case "plain":
        return `dosa`
        break

        case "aalu":
            return `chaat`
            break

        case "veg":
            return `burger`
            break
    }
}