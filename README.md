# JS-Assignment
 
Solutions for Assignment 4 - Fundamentals of Web Design (CSE 106)
 
---
 
## Q1 - Digit Gatekeeper
**Approach:** Loop from L to R. For each number, check three things: divisible by K, no digit is 0, and sum of digits is prime.
**Complexity:** O(R - L) roughly
 
---
 
## Q2 - Roll-Seed Lock
**Approach:** Apply the even/odd rule 3 times in a loop. Then check if result is 3-digit and middle digit equals seed.
**Complexity:** O(1) - always just 3 steps
 
---
 
## Q3 - Mirror Corridor
**Approach:** Try every X from 0 to 100000. For each, check if (N+X) is divisible by K and is a palindrome. Stop at first match.
**Complexity:** O(100000) in worst case
 
---
 
## Q4 - Fare Calculator
**Approach:** Apply each fare rule one by one in order. Use Math.ceil to round up to nearest 5.
**Complexity:** O(1)
 
---
 
## Q5 - Skipping Numbers
**Approach:** Use a while loop, keep adding numbers (skipping multiples of seed+2) until sum reaches N.
**Complexity:** O(m) where m is the answer
 
---
 
## Q6 - Contest Score Judge
**Approach:** Calculate score using formula, then apply each rule (negative check, total > 50 check), then decide PASS/FAIL.
**Complexity:** O(1)
