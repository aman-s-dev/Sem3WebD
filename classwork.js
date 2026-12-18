// var arr = [];
// var n = parseInt(prompt("Enter the number of elements: "));
// for (var i=0; i<n; i++){
//     arr[i] = parseInt(prompt("Enter element " + (i+1) + ": "));
// }

// function sumArray(...nums){
//     return nums.reduce((acc, b) => acc+b, 0);
// }

// console.log(sumArray(...arr));

// -------------------------------------------------------------

const express = require('express');
const app = express();
app.use(express.json());
let students = [
    {id: 1, name: 'Aman'},
    {id: 2, name: 'Amaan'}
]
app.get('/students', (req, res)=>{
    res.json(students);
});
app.post('/students', (req, res)=>{
    const student = req.body;
    students.push(student);
    res.send("Student added successfully");
});
app.put('/students/:id', (req, res)=>{
    const id = parseInt(req.params.id);
    const student = students.find(s=>s.id==id);
    if(student){
        student.name = req.body.name;
        res.send("Student updated successfully");
    }
    else{
        res.send("Student deleted successfully");
    }                                                                           
});
app.delete('/students/:id', (req, res)=>{
    const id = parseInt(req.params.id);
    student = students.filter(s => s.id==id);
    res.send("Student deleted successfully"); 
});

app.listen(4004, ()=> {
    console.log("Server running on port 4004");
})


// -------------------------------------------------------------
// -------------------------------------------------------------
// -------------------------------------------------------------

