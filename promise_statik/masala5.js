const p1 = new Promise(res => setTimeout(() => res("Sekin"), 2000));
const p2 = new Promise(res => setTimeout(() => res("Tez"), 500));

Promise.race([p1, p2])
  .then(natija => console.log(natija));