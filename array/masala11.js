function mySort(arr) {
    for (let i = 0; i < arr.length; i++) {
        for (let x = 0; x < arr.length-1; x++) {
            if (arr[x] > arr[x + 1]) {
                let num = arr[x]
                arr[x] = arr[x + 1]
                arr[x + 1] = num
            }
        }
    }
    
    return arr
}

console.log(mySort([3, 1, 5, 6, 7, 8, 12, 9, 5, 7, 4, 5, 4, 5, 3, 2]))