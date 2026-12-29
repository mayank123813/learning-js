let str = "aabc";
let ans = ""

let queue = [];

let map = new Map();

for(let i =0;i<str.length;i++){

    queue.push(str[i]);
    map.set(str[i],(map.get(str[i]) || 0)+1)

    while(queue.length!=0 && map.get(queue[0])>1){
        queue.shift()
    }
    if(queue.length==0){
        ans = ans.concat('#')
    }
    else{
        ans = ans.concat(queue[0])
    }
    
}

console.log(ans)