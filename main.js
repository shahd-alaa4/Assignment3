// 1. Use a readable stream to read a file in chunks and log each chunk. (0.5 Grade) 
// • Input Example: "./big.txt" 
// • Output Example: log each chunk
// ----------------------------------
// const path = require("node:path")
// const fs = require("node:fs")
// const filePath = path.resolve("./big.txt")

// const readStream = fs.createReadStream(filePath , {encoding:"utf-8"})
// readStream.on('data',(chunk) =>{
//     console.log({chunk});

// } )
// ________________________________

// 2. Use readable and writable streams to copy content from one file to another. (0.5 Grade) 
// • Input Example: "./source.txt", "./dest.txt" 
// • Output Example: File copied using streams
// -------------------------------------
// const path = require("node:path")
// const fs = require("node:fs")
// const filePath = path.resolve("./big.txt")
// const destPath = path.resolve("./dest.txt")

// const readStream = fs.createReadStream(filePath , {encoding:"utf-8"})
// const writeStream = fs.createWriteStream(destPath , {encoding:"utf-8"})
// readStream.on('data',(chunk) =>{
//     console.log({chunk});
//     writeStream.write(chunk)

// } )
// ___________________________________

// 3. Create a pipeline that reads a file, compresses it, and writes it to another file. (0.5 Grade) 
// • Input Example: "./data.txt", "./data.txt.gz" 
// ----------------------------------------
// const { createGzip } = require("node:zlib")
// const zip = createGzip()
// const path = require("node:path")
// const fs = require("node:fs")
// const filePath = path.resolve("./data.txt")
// const dataPath = path.resolve("./data.txt.gz")


// const readStream = fs.createReadStream(filePath, { encoding: "utf-8" })
// const writeStream = fs.createWriteStream(dataPath, { encoding: "utf-8" })

// readStream.pipe(zip).pipe(writeStream)
// readStream.on('data', (chunk) => {
//     console.log({ chunk });
// })

// _______________________________________

// Part2: Simple CRUD Operations Using HTTP ( 5.5 Grades): 
// For all the following APIs, you must use the fs module to read and write data from a JSON file (e.g., users.json).
// ----------------------------
const fs=require("node:fs") 
const http=require("node:http")
const path=require("node:path") 
const port=3000 
const filePath =path.resolve('users.json')

let users = [];


// Do not store or manage data using arrays (0.5 Grades). 
// 1. Create an API that adds a new user to your users stored in a JSON file. (ensure that the email of the new user doesn’t exist before) (1 Grade) 
// o URL: POST /user 
// ---------------------------


const server = http.createServer((req, res) => { 

  const { url, method } = req;

  if (url === "/user" && method === "POST") { 

    const readStream = fs.createReadStream(filePath, { encoding: "utf-8" });

    const finduser = newUser.find((ele) => {
      return ele.email == email;
    });

    if (finduser) {
      res.writeHead(409, { "content-type": "application/json" });
      res.write(JSON.stringify({ message: "Email already exists." }));
      res.end();
    } else { 
      data.push({ id: Date.now(), email });

      res.writeHead(201, { "content-type": "application/json" });
      res.write(JSON.stringify({ message: "User added successfully." })); 
      res.end(); 
    } 
  }




// ____________________________________
 
 
// 2. Create an API that updates an existing user's name, age, or email by their ID. The user ID should be retrieved from the URL (1 Grade) 
// Note: Remember to update the corresponding values in the JSON file 
// o URL: PATCH /user/id 
// ----------------------------

// ______________________________________-
 
// 3. Create an API that deletes a User by ID. The user id should be retrieved from the URL (1 Grade) 
// Note: Remember to delete the user from the file 
// o URL: DELETE /user/id 
// ------------------------------------

// ____________________________________________________
 
// 4. Create an API that gets all users from the JSON file. (1 Grade) 
// o URL: GET /user 
// --------------------------------
 
   else if (url === "/user" && method === "GET") {
    const users = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(users));
  }
});


 server.listen(port, () => { 
    console.log("Server running on", port);
 });
// _______________________________________


// 5. Create an API that gets User by ID. (1 Grade) 
// o URL: GET /user/:id 
// o Output: 
//----------------------------------





// 1. What is the Node.js Event Loop? (0.5 Grade) 
// ----------------------------------
 
// Node.js هو Single Thread ومع ذلك بيقدر يشغّل حاجات كتير في نفس الوقت عن طريق Event Loop.
// الـ Event Loop هو اللي بيتحكّم الـ thread يشغّل إيه دلوقتي 
//  وبيظبط ترتيب تنفيذ المهام يعني لو لقى حاجات بتاخد وقت  بيشوف هتتعمل فين وهتتنفّذ إمتى  وأنهي Task هتت-run قبل التانية وليه.
// وهنا بيدخل libuv اللي بيستخدم Thread Pool (4 threads) عشان يشغّل الـ tasks التقيلة 
//  كل thread يشتغل على Task معينة  وبمجرد ما تخلص يرجع النتيجة للـ Event Loop.
// Node.js نفسه شغال بالـ Event Loop اللي هو عبارة عن infinity while loop  واللي بيمر بعدة مراحل أساسية:
// 1- check if any timmers are ready to execute
// يشوف لو فيه setTimeout أو setInterval جاهزين للتنفيذ.
// 2-check if any long running or os operations
// زي عمليات الـ fs أو أي Tasks تقيلة محتاجة Thread Poolو زي السيرفر.
// 3- await time 
// بينتظر Events جديدة لو مفيش حاجة جاهزة.
// 4-run any immediate
// يشغل setImmediate لو موجود.
// 5-listen to any close event  
// يشوف أي Events للـ close زي socket .close.
// 6-to move tick()


// const timersOperation = [] => خاصة بـ setTimeout / setInterval

// const longRunningOperation = [] => خاصة بـ fs (عمليات تقيلة)

// const osOperation = [] => خاصة بـ server  

// ودور الـ Event Loop إنه ينقل الحاجة من الـ 
// Call Stack ويحطّها في الـ Operations المناسبة في الميموري  وبعدين يرجّعها وقت ما تكون جاهزة للتنفيذ.

// // _______________________________________
// 2. What is Libuv and What Role Does It Play in Node.js? (0.5 Grade) 
// -----------------------------
// الـ JS code بيكلم الـ Node.js والـ Node.js بتكلم حاجة معمولة بـ C/C++ اسمها libuv وهي المسؤولة إنها تهندل الـ async tasks مع الـ V8.
// طب إزاي كود JavaScript يكلم كود C++؟
// Node.js مبنية جواها 50% JavaScript و 50% C++ وعندها حاجة اسمها binding lib / internal binding.
// من خلال الـ bindings دي وباستخدام V8 الـ JS يقدر يوصل للـ Node src (C++ code) وبعد كده الـ C++ يكلم الـ libuv فكلهم يقدروا ينفذوا الـ tasks.
// والـ libuv جواها Thread Pool (4 threads) وكل Thread يبدأ يشتغل على Task مختلفة فبيحصل كذا operation في نفس الوقت.
// // ___________________________________

// 3. How Does Node.js Handle Asynchronous Operations Under the Hood? (0.5 Grade) 
// ---------------------------------
// Node.js شكله من بره Single Thread
// بس من جوه فيه operations  بتشتغل مع بعض عشان تخلي أي عملية Async تتنفذ من غير ما توقف الكود
// الـ JS code يكلم Node.js
// Node.js يكلم الـ C++ عن طريق bindings
// C++ يكلم libuv
// libuv عنده 4 threads يوزع عليهم الـ async tasks
// ولما يخلصوا يرجع النتائج للـ Event Loop
// والـ Event Loop يشغل callback على الـ main thread
// من غير ما يوقف البرنامج

// _________________________________________
// 4. What is the Difference Between the Call Stack, Event Queue, and Event Loop in Node.js? (0.5 Grade) 
// ------------------------------
// Call Stack =>ده المكان اللي بيتنفذ فيه كود الـ JavaScript سطر بسطر
// أي function بتناديها بتدخل الـ Stack ولما تخلص بتخرج منه

// Event Queue =>ده مكان للانتظار للـ callbacks اللي خلصت برا عند libuv
//  يعني مثلًا: setTimeout خلص, fs عملية خلصت, server request رجع
// كل ده يتحط في الـ Queue ويستنى دوره
// يعني الـ Event Queue = callback الجاهزة تتنفذ بس مستنية الـ Stack يفضى


// Event Loop =>هل الـ Call Stack فاضي؟
// لو فاضي => ياخد أول callback من الـ Event Queue ويدخله للـ Stack
// لو مش فاضي => يستنى

// __________________________________

// 5. What is the Node.js Thread Pool and How to Set the Thread Pool Size? (0.5 Grade) 
// ------------------------------------
// Node.js Single Thread للـ JS
// لكن عنده Thread Pool جوه libuv فيها 4 threads  بيشتغلوا على الـ tasks الثقيلة
//  ونقدر نغيّر حجم الـ Thread Pool عن طريق UV_THREADPOOL_SIZE
// ___________________________________

// 6. How Does Node.js Handle Blocking and Non-Blocking Code Execution? (0.5 Grade)
// -------------------------------
// readFileSync Blocking => البرنامج كله يوقف لحد ما يخلص قراءة الملف
//   يوقف البرنامج كله لحد ما المهمة تخلص 
//   Non-Blocking Code (Asynchronous)المهمة تتنفذ في الخلفية والـ callback يرجع بعدين والبرنامج يفضل شغال
// readFile Non-Blocking => العملية تتنفذ في الـ Thread Pool والـ callback يرجع للـ Event Loop لما تخلص
//  Node.js بيخلي معظم العمليات Non-Blocking عشان يقدر يشغل حاجات كتير في نفس الوقت من غير ما يهنّج البرنامج