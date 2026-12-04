// JavaScript (aur Node.js) single-threaded hota hai, isliye asynchronous code ko handle karne ke liye Event Loop do alag-alag queues use karta hai: Microtask Queue aur Macrotask Queue (jise Task Queue ya Callback Queue bhi kehte hain).Sabse pehle Golden Priority Rule samajh lein:Call Stack khali hone ke baad, Event Loop hamesha pehle poori Microtask Queue ko khali (execute) karta hai, aur uske baad hi Macrotask Queue se sirf EK task uthata hai.Ise detail mein functions ki exact priority order ke saath samajhte hain:1. Execution Priority Order (Top to Bottom)Synchronous Code (Call Stack): Sabse pehle normal line-by-line synchronous code chalta hai (e.g., console.log, loops, new Promise(...) ke andar ka executor block).Microtask Queue (VIP / High Priority):process.nextTick() (Sirf Node.js mein — iski priority sabse zyada hoti hai, Promises se bhi pehle)Promise.then(), Promise.catch(), Promise.finally()await ke baad wala bacha hua codequeueMicrotask()MutationObserver (Browser mein)Macrotask Queue (Normal Priority):setTimeout() aur setInterval()setImmediate() (Sirf Node.js mein)I/O operations (File read/write, Network requests)UI Rendering & DOM Events (click, scroll) (Browser mein)2. Ek Classic Code Example se SamajheinNeeche diye gaye code ka output kya hoga?JavaScriptconsole.log('1. Sync Start');

// setTimeout(() => {
//   console.log('2. setTimeout (Macrotask)');
// }, 0);

// Promise.resolve().then(() => {
//   console.log('3. Promise.then (Microtask)');
// });

// queueMicrotask(() => {
//   console.log('4. queueMicrotask (Microtask)');
// });

// console.log('5. Sync End');
// Exact Output:Plaintext1. Sync Start
// 5. Sync End
// 3. Promise.then (Microtask)
// 4. queueMicrotask (Microtask)
// 2. setTimeout (Macrotask)
// Aisa Kyun Hua? (Step-by-Step)1 aur 5 Synchronous the, toh seedha Call Stack par chale gaye.setTimeout ko 0ms dene ke baad bhi woh Macrotask Queue mein gaya.Promise.then aur queueMicrotask dono Microtask Queue mein gaye.Jaise hi Call Stack khali hua, Event Loop ne setTimeout ko ignore karke pehle saare Microtasks (3 aur 4) khatam kiye, aur sabse aakhir mein Macrotask (2) chalaya.3. Node.js Specific Special Priority (nextTick vs Promise vs setImmediate)Agar aap Node.js backend par kaam kar rahe hain, toh teen khaas functions ki priority order yeh hoti hai:process.nextTick() (Sabse pehle — Microtask queue ke bhi aage)Promise.then() / queueMicrotask() (Baaki Microtasks)setTimeout(..., 0) / setImmediate() (Macrotasks)JavaScriptsetImmediate(() => console.log('1. setImmediate'));
// setTimeout(() => console.log('2. setTimeout'), 0);
// Promise.resolve().then(() => console.log('3. Promise'));
// process.nextTick(() => console.log('4. nextTick'));

// // Output:
// // 4. nextTick
// // 3. Promise
// // 2. setTimeout
// // 1. setImmediate
// 4. Ek Zaroori Warning: Microtask StarvationKyunki Event Loop tab tak agle Macrotask par nahi jaata jab tak Microtask Queue 100% khali na ho jaye, agar ek Microtask ke andar se baar-baar naye Microtasks (Promise.then ya process.nextTick) recursive loop mein create hote rahein, toh:Macrotasks (setTimeout, API I/O requests, UI clicks) kabhi chal hi nahi payenge (starve ho jayenge) aur aapka server ya browser freeze ho jayega.Quick Summary TableQueue TypeFunctions IncludedKab Chalta Hai?Call Stack (Sync)Normal functions, console.log, Promise constructor bodyTurant (Immediate)Microtask Queueprocess.nextTick, Promise.then/catch/finally, await, queueMicrotaskHar sync block aur har ek macrotask ke baad poora queue khali hone takMacrotask QueuesetTimeout, setInterval, setImmediate, I/O callbacks, DOM eventsMicrotask queue poori khali hone ke baad ek baar mein ek task