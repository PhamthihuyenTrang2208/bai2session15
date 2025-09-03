let a = prompt(`Hãy nhập một chuỗi thứ 1:`);
let b = prompt("Hãy nhập một chuỗi thứ 2");
let a1=a.split(",");
let b1= b.split(",");
        if(a1.length===b1.length){
            console.log(`độ dài hai chuỗi bằng nhau.`); 
           
        }
        else{
            console.log('độ dài hai chuỗi khác nhau.');
           
        }
        let same = true;
        for(let i=0;i<a1.length;i++){
            if(a1[i]!==b1[i])
                {console.log(`hai chuỗi có giá trị phần tử khác nhau`);
               
        } 
    if(same)
    {console.log("hai chuỗi có giát trị phần tử giống nhau.");
    }break;
}
