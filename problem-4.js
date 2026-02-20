/*function signature/sample */
function gonoVote(array) {
    //write your code here
    if(!Array.isArray(array)){
        return "Invalid"
    }
    let haVote = 0;
    let naVote = 0;
    for(let i = 0; i < array.length; i++){
        if(array[i] === "ha"){
            haVote++;
        }
        else if(array[i] === "na"){
            naVote++;
        }
    }
    if(haVote > naVote){
       return true;
    }
    else if(haVote < naVote){
        return false;
    }
    else{
        return "equal";
    }    
}

