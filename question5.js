// Question 5 - Skipping Numbers
 
var N = parseInt(prompt("Enter N:"));
var seed = parseInt(prompt("Enter seed:"));
 
var divisor = seed + 2;
var sum = 0;
var m = 0;
 
while (true) {
    m++;
 
   
    var s = 0;
    for (var i = 1; i < m; i++) {
        if (i % divisor !== 0) {
            s += i;
        }
    }
 
    s += m;
 
    if (s >= N) {
        sum = s;
        break;
    }
}
 
alert(m + " " + sum);
 