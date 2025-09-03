let a=[];
for(let i=0;i<15;i++){
    let num=prompt(`Hãy nhập vào ô thứ ${i+1} chữ bất kỳ có chứa ký tự "-":`);   
        a.push(num);
        let index= a.indexOf("-");
        if (index!==-1)
            {
            alert(`không hợp lệ, hãy nhập lại`);
            break;
        }}
        console.log(`mảng trước khi đổi ký tự ${a}`);    
    for( let i=0;i<a.length;i++)
    {
    a[i]=a[i].replace(/-/g,"_");}
    console.log(`sau khi đổi ${a}`);



    