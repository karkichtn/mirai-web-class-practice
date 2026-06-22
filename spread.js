function display(...arr){ //rest
    console.log("hi");
    console.log(arr);

    let utkarsh=[200,100,...arr];   //spread


}
display(23,34,25,12,5,3,2);