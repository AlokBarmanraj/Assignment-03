/*function signature/sample */
function analyzeText(str) {
    // Your code here
    if(typeof str !== "string"){
        return "Invalid";
    }
    else if(str.trim().length === 0){
        return "Invalid"
    }
    const longWords = str.split(" ");
    const token = str.split(" ").join("").length;
    let longWordsLength = 0;
    let text = "";
    for(let i = 0; i < longWords.length; i++){
      if(longWords[i].length > longWordsLength){
        longWordsLength = longWords[i].length;
        text = longWords[i];
      }  
    }
    return{
        longwords: text,
        token: token 
    }
}





