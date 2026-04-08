// Question 3 - Mirror Corridor
 
var N = parseInt(prompt("Enter N:"));
var K = parseInt(prompt("Enter K:"));
 
var answer = -1;
 
for (var X = 0; X <= 100000; X++) {
    var num = N + X;
 
    
    if (num % K !== 0) {
        continue;
    }
 
   
    var str = num.toString();
    var reversed = str.split("").reverse().join("");
 
    if (str === reversed) {
        answer = X;
        break; 
    }
}
 
alert(answer);
 