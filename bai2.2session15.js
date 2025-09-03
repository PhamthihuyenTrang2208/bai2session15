let a = [];
for(let i=0;i<10;i++){
    let n=prompt(`Hãy nhập một ký tự ngẫu nhiên ${i+1}:`);
        a.push(n);}
let b = a.filter(num => Number(num));
    if(b.length===0){
console.log(`không có ký tự số trong mảng.`);} 
else {console.log(`ký tự số trong mảng là ${b}`);}