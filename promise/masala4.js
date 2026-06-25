const a = new Promise ((res) => {
    res(5)
})

a
    .then(res => res * 2)
    .then(res => console.log(res))