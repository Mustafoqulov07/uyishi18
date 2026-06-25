Promise.reject(new SyntaxError('Xato amal'))
    .catch(err => console.log(err.name, err.message))