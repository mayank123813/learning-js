// let arr = new Array(); empty array

let arr = [8,9,1,4,3,6,5,1,4,11,3];
let k = 3

let dequeue = []
let res=[]

for(let i = 0;i<arr.length;i++){
    
    if(dequeue.length!=0 && dequeue[0]<=i-k){
        dequeue.shift();
    }
    while(dequeue.length!=0 && arr[i]>=arr[dequeue[dequeue.length-1]]){
        dequeue.pop();
    }

    dequeue.push(i);

    if(i>=k-1){
        res.push(arr[dequeue[0]]);
    }
}

console.log(res)



