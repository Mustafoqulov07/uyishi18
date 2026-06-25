try {
    const a = 2;
    a = 3
} catch (err) {
    console.log(err.name)
} finally {
    console.log('Ish tugadi')
}