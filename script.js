let p = 1
while(p<=10){
    let num = p++
    console.log(num)
}

console.log("----------")

for(let y = 0; y<=20;y++){
    if(y % 2===0){
        continue;
    }
    console.log(y,"Парне")
}

console.log("----------")

for(let a = 7; a <=70; a+= 7){
    console.log(a)
}

console.log("----------")

const n=+prompt("Напишіть число")
for(let i = 1;i<n;i++){
    console.log(i)
}

console.log("----------")

let o = 0
while(o<20){
    let num = o++
    if (o %3 !== 0){
        console.log(o)
    }
}