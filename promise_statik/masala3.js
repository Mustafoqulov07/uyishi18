const p1 = new Promise(res => {
    setTimeout(() => {
        res('Jahongir')
    },2000)
})

const p2 = new Promise(res => {
    setTimeout(() => {
        res('Mustafoqulov')
    },1500)
})

const p3 = new Promise(res => {
    setTimeout(() => {
        res('Yodgorovich')
    },1000)
})
Promise.all([p1, p2, p3])
    .then(natija => console.log(natija));