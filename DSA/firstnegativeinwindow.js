
console.log(result())
let arr = [-1,0,2,-1,2,0,-99,1,2,-1];
let k = 3;

let queue = []
let res=[]

function result(){
    for(let i = 0;i<arr.length;i++){

    if(arr[i]<0){
        queue.push(i);
    }
}


for(let i = 0;i<arr.length-k+1;i++){
 while(queue.length!=0 && queue[0]<i){
    queue.shift()
 }
 if(queue.length!=0 && queue[0]<=i+k-1){
    res.push(arr[queue[0]])
 }
}
return res
}

