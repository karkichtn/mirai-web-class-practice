//In javascript, a closure is a feature when an inner function has access to the variable of its outer (enclosing)
//function, even after the outer fuction fishes executing 

function counter (){
    let count=0;
    return function(){
        count=count+5;
        console.log(count);


    }

}

let aara=counter();
aara();
aara();

let m=counter();
m();
m();