

 console.log(result("mayank"))

function result(value){

    let reversed=""
    for(let i = value.length-1;i>=0;i--){

        reversed+=value[i];
    }

    return reversed;

}

//we can call even before declaring the function its called hoisting
