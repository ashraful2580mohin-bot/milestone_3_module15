 

 // give me the number from 1 to 20 that are divisuble by 3

 let total = 0 ; 
 for( let num = 1; num <= 20 ; num++){
    if ( num %3 === 0){
        console.log(num);
        total = num + total ;
        
    }
 }
 console.log( 'this is total sum odd number:', total)