    let variable = "hello"
    let chars = variable.split("")
    let rev=""
    for(let i=chars.length-1;i>0;i--){
        rev+=chars[i]
    }
    console.log(rev)
    if(variable==rev){
        console.log("It’s a palindrome!")
    }
    else
    {
        console.log("Not a palindrome!")
    }