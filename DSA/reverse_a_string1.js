

console.log(func("mayank"))

const func = (value)=>{
  let rev=""

  for(let i = value.length;i>=0;i--){
    rev+=value[i]

  }
  return rev
}
//temporal deadzon zone->function called even before declration which throw reference error
