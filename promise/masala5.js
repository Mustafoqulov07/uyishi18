const a = new Promise((res)  => {
    res('bajarildi');
})

a
    .then(res => console.log(res))
    .finally(() => console.log('tugadi'))