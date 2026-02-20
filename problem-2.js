/*function signature/sample */
function validOtp(otp) {
    // Your code here
    if(typeof otp !== "string"){
        return "Invalid";
    }
    else if(otp.length !== 8){
        return false;
    }
    else if(otp.startsWith( "ph-")){
        return true;
    }
    else{
        return false;
    }
}

