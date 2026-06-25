const a = new Promise((res) => {
    res('Bajarildi');
})

a
    .then((res) => {
        console.log(res)
    })