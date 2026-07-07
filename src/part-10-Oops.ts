// class Chai {
//     flavour:string;
//     price:number;

//     // constructor(flavour:string,price:number){
//     //     this.flavour=flavour
//     //     this.price=price
//     // }
//     constructor(flavour:string){
//         this.flavour=flavour
//         console.log(this)
        
//     }
// }

// // const masalaChai=new Chai("ginger",20)
// const masalaChai=new Chai("ginger")


// masalaChai.flavour="masala"


//access modifier
class Chai {
    public flavour:string="masala"

    private secretIngredients="Cardamon"

    reveal(){
        return this.secretIngredients
    }

    


}

class Shop{
    protected shopname="Chai corner"
}

class Branch extends Shop{
    getname(){
        return this.shopname
    }
}

