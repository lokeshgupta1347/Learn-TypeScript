let  response:any="42"

let numericLength:number=(response as string).length

type Book={
    name:string
}


let bookstring='{"name":"One thing"}'

let bookObject=JSON.parse(bookstring) as Book

console.log(bookObject.name)

const htmlElement=document.getElementById("username") as HTMLInputElement

let value:any

value="coffee"
value=[1,2,3]
value=2.5
value.toUpperCase()

let newvalue:unknown

newvalue="coffee"
value=[1,2,3]
newvalue=2.5
// newvalue.toUpperCase()

if(typeof newvalue==="string"){
    newvalue.toUpperCase();
}


try {
    
} catch (error) {
    // console.log(error.message)    not good pratice

    if(error instanceof Error){
        console.log(error.message)
    }

    console.log("Error",error)
    
}

const data:unknown="chai aur code"
const strData:string=data as string


type Role="admin" | "user" | "superadmin"

function redirectBasedOnRole(role:Role):void
{
    if(role==="admin"){
        console.log("Redirecting to admin dashboard");
        return
    }

    if(role==="user"){
        console.log("Redirecting to user dashboard");
        return
    }

    role;

}