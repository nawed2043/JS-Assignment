// --- Question 1: Digit Gatekeeper ---
function question1() {
    let L = parseInt(prompt("Enter L:"));
    let R = parseInt(prompt("Enter R:"));
    let K = parseInt(prompt("Enter K:"));
    let count = 0;

    for (let x = L; x <= R; x++) {
       
        if (x % K === 0) {
            let s = x.toString();
            
           
            if (s.includes('0')) {
                continue; 
            }

           
            let sum = 0;
            for (let i = 0; i < s.length; i++) {
                sum += parseInt(s[i]);
            }

           
            let isPrime = true;
            if (sum < 2) isPrime = false;
            for (let i = 2; i <= Math.sqrt(sum); i++) {
                if (sum % i === 0) {
                    isPrime = false;
                    break;
                }
            }

            if (isPrime) {
                count++;
            }
        }
    }
    alert(count);
}