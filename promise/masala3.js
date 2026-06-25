const a = new Promise((res) => {
    setTimeout(() => {
        res('Tayyor')
    },2000)
})

a.then((res) => console.log(res));