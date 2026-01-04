function Number(a,b,c){
    if(a==13){
        return 0
    }
    else if(b==13){
        return a;
    }
    else if(a==13 || b==13 || c==13){
        return "ntng"
    }
    else{
        return a+b+c
    }
}
console.log(Number(10,13,15))