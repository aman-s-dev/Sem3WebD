// Student Notification system
const EventEmitter = require('events');
class StudentNotificationEmitter extends EventEmitter{}
const studentEmitter = new StudentNotificationEmitter();
studentEmitter.on('studentRegistered', (name, rollNum)=>{
  console.log(`Student Registered -> Name: ${name}, Roll Number: ${rollNum}`);
});
studentEmitter.on('studentLogout', (name) => {
  console.log(`Logout Notification-> ${name} has successfully logged out.`);
});
studentEmitter.emit('studentRegistered', 'Aman Shukla', 101);
studentEmitter.emit('studentLogout', 'Aman Shukla');


// 
console.log("1. Start of script (Synchronous)");

setTimeout(() => {
    console.log("4. setTimeout callback (Timers phase)");
}, 0);

setImmediate(() => {
    console.log("5. setImmediate callback (Check phase)");
});

process.nextTick(() => {
    console.log("3. process.nextTick callback (Microtask queue)");
});

console.log("2. End of script (Synchronous)");


// 
const fs = require('fs');
const fileName = 'students.txt';

// 1. Create a file and insert student details
const initialData = "ID: 101 | Name: Alice Smith | Course: Computer Science\n";
fs.writeFileSync(fileName, initialData);
console.log("1. File created and initial student details inserted.");

// 2. Read and display the file contents
let content = fs.readFileSync(fileName, 'utf8');
console.log("\n2. File Contents:\n" + content);

// 3. Append a new student's details without deleting existing records
const newStudent = "ID: 102 | Name: Bob Jones | Course: Information Technology\n";
fs.appendFileSync(fileName, newStudent);
console.log("3. New student appended successfully.");

// 4. Update the file contents with new information
// (Reading current contents, modifying/replacing, and writing back)
let updatedContent = fs.readFileSync(fileName, 'utf8');
updatedContent = updatedContent.replace("ID: 101", "ID: 101-A"); // Example update
fs.writeFileSync(fileName, updatedContent);
console.log("\n4. File updated with new information:\n" + fs.readFileSync(fileName, 'utf8'));

// 5. Delete the file
fs.unlinkSync(fileName);
console.log("5. File deleted successfully.");



// ### Question 4: College Notice Management (`notice.txt`)

const fs = require('fs');
const noticeFile = 'notice.txt';

// 1. Creates a file called notice.txt & 2. Writes a college notice into the file
const noticeText = "NOTICE: Mid-term examinations will commence from next Monday.\n";
fs.writeFileSync(noticeFile, noticeText);
console.log("1 & 2. 'notice.txt' created and college notice written.");

// 3. Reads and displays the notice
let noticeContent = fs.readFileSync(noticeFile, 'utf8');
console.log("\n3. Current Notice:\n" + noticeContent);

// 4. Appends an additional instruction
const additionalInstruction = "Instruction: Please bring your ID cards to the examination hall.\n";
fs.appendFileSync(noticeFile, additionalInstruction);
console.log("4. Additional instruction appended.");

// 5. Displays the updated notice
let finalNotice = fs.readFileSync(noticeFile, 'utf8');
console.log("\n5. Updated Notice:\n" + finalNotice);


// Create Server
 














const Event = require("events");

class MyEmitter extends Event {}

const emitter = new MyEmitter();

emitter.on("greet", (name) => {
    console.log(`Hello ${name}!`);
});

emitter.on("exit", () => {
    console.log("Exiting the program...");
});

emitter.emit("greet", "Aman");
emitter.emit("exit");

class Button extends Event {
    click() {
        console.log("Button was clicked");
        this.emit("click", "Click event");
    }
}

const button = new Button();

button.on("click", (event) => {
    console.log(`Button event has click: ${event}`);
});

button.click();


console.log("Start");

process.nextTick(() => {
    console.log("process.nextTick");
});

setTimeout(() => {
    console.log("setTimeout");
}, 0);

setImmediate(() => {
    console.log("setImmediate");
});

console.log("End");

const fs = require("fs");

fs.writeFile("std.txt", "Name: AMAN", (err) => {
  if (err) {
    console.log(err);
  } else {
    console.log("File created");

    fs.appendFile("std.txt", "\nAge: 20", (err) => {
      if (err) {
        console.log(err);
      } else {
        console.log("File has been updated");

        fs.readFile("std.txt", "utf8", (err, data) => {
          if (err) {
            console.log(err);
          } else {
            console.log("File has been read");
            console.log("File content:");
            console.log(data);

            fs.unlink("std.txt", (err) => {
              if (err) {
                console.log(err);
              } else {
                console.log("File has been deleted");
              }
            });
          }
        });
      }
    });
  }
});

// Creating SERVER

const A = require('http')
const server = A.createServer((req, res)=>{
  res.writeHead(200, {'content-type ': 'html'})
  res.end('<h1>This is our Basic Server</h1>')
})
server.listen(3000, ()=>{
  console.log("Server is running is port 3000")
})

// function App() {
//   <div>
//     <h1>welcome to React</h1>
//     <p> This Is my first React Experience</p>
//   </div>
// }







