const p1 = new Promise(res => {
    setTimeout(() => {
        res('1')
    },2000)
})

const p2 = new Promise(res => {
    setTimeout(() => {
        res('2')
    },1500)
})

const p3 = new Promise(res => {
    setTimeout(() => {
        res('3')
    },1000)
})
Promise.all([p1, p2, p3])
    .then(natija => console.log(natija));