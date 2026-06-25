const a = new Promise ((res,rej) => {
    rej('rad etilgan')
})

a
    .catch((rej) => console.log(rej));