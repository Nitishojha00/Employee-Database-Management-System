const eList = document.getElementById('eList');
const btn2 = document.getElementById('btn2');
const btn1 = document.getElementById('btn');
const name = document.getElementById('name');
const addr = document.getElementById('address');
const emaill = document.getElementById('email');
const phonee = document.getElementById('mobile');
const dobb = document.getElementById('dob');
const form_container = document.querySelector('.form-container');
const form = document.querySelector('form');
// let employees = 0;
// let arr = [];
// 🔥 Load saved data
let arr = JSON.parse(localStorage.getItem("employees")) || [];
let employees = arr.length;

// 🔁 Render previously saved employees
arr.forEach((emp, index) => {
    let div = document.createElement('div');
    div.textContent = emp.fullName;
    div.id = index;
    eList.appendChild(div);
});


btn1.addEventListener('click', (e) => {
    form_container.style.display = "block"; // ✅ set to block or flex
});


form.addEventListener('submit',(e)=>{
    e.preventDefault();
    let data = new FormData(form);
    // To get form values
    // Assuming you already have a FormData object called 'data'
    let fullName = data.get("fullname");
    let email    = data.get("email"); 
    let num      = data.get("phone");
    let db       = data.get("dob");
    let gender   = data.get("gender");
    let add      = data.get("address");

    // Create the object
    let user = {
    fullName: fullName,
    email: email,
    phone: num,
    dob: db,
    gender: gender,
    address: add
    };

    arr.push(user);
    localStorage.setItem("employees", JSON.stringify(arr)); // ✅ Save to storage
    updateEmployeeList(fullName);
    // finally display hidden krdenge
    form_container.style.display  = 'none';
});

function updateEmployeeList(name)
{
    let div = document.createElement('div');
    div.textContent = name;
    eList.append(div);
    div.id = `${employees}`;
    employees++;
}


eList.addEventListener("click",(e)=>{
     let idx = parseInt(e.target.id);
     const lst = document.getElementById('idx');
     name.textContent = `Name : ${arr[idx].fullName}`;
     addr.textContent = `Address : ${arr[idx].address}`;
     emaill.textContent = `Email : ${arr[idx].email}`;
     phonee.textContent = `Phone : ${arr[idx].phone}`;
     dobb.textContent = `Dob : ${arr[idx].dob}`;
})