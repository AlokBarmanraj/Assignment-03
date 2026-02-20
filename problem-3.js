/*function signature/sample */
function finalScore(omr) {
    //write your code here
    const {right, wrong, skip}= omr;
    if(typeof omr !== "object" || Array.isArray(omr)){
        return "Invalid";
    }
    else if(typeof right !== 'number' || typeof wrong !== "number" || typeof skip !== "number"){
      return "Invalid";  
    }
    else if(right + wrong + skip !== 100){
        return "Invalid";
    }
    const totalScore = (right * 1) - (wrong * 0.5);
    return Math.round(totalScore);
}

