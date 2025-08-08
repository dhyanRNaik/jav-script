function palindrome(myString){
    var input= myString.toLowerCase();

var reversed = input.split('').reverse().join('');
    if(input === reversed){
        document.write("<div>" + myString + " is a palindrome</div>");
    }
    else{
        document.write("<div>" + myString + " is not a palindrome</div>");
    }}
    palindrome("math");



