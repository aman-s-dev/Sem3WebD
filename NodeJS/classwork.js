var arr = [];
var n = parseInt(prompt("Enter the number of elements: "));
for (var i=0; i<n; i++){
    arr[i] = parseInt(prompt("Enter element " + (i+1) + ": "));
}

function sumArray(...nums){
    return nums.reduce((acc, b) => acc+b, 0);
}

console.log(sumArray(...arr));

// -------------------------------------------------------------




// -------------------------------------------------------------
// -------------------------------------------------------------
// -------------------------------------------------------------

