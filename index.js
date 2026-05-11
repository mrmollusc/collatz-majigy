//ich bin guten morgen
//i want that macbook neo mfs bruh
let u = Number(prompt('enter a number'));
function collatzloop(n){
    let i=0;
    while(n>1){
        if(n%2==0){
            n=n/2
            i++
        }
        else if(n%2==1 && n!=1){
            n=(n*3)+1
            i++
        }
        
        
    }
    return i;
    }
collatzloop(u);
console.log('the collatz length of', u,'is', collatzloop(u) );
//thanks for using collatz thing number 1 I just need my hours bruh
    
if(x=0 && x>67){print('i ahte nigels')}