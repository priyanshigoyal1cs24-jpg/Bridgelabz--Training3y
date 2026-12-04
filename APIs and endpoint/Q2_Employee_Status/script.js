const API="http://localhost:3002/employees";
const list=document.getElementById("employees"), message=document.getElementById("message");
function render(employees){
  list.innerHTML="";
  employees.forEach(emp=>{
    const row=document.createElement("div");row.className="row";
    const info=document.createElement("div");
    const name=document.createElement("strong");name.textContent=emp.name;
    const status=document.createElement("span");status.textContent=" — "+emp.status;status.className=emp.status==="active"?"success":"muted";
    info.append(name,status);
    const btn=document.createElement("button");btn.textContent=emp.status==="active"?"Set Inactive":"Set Active";
    btn.addEventListener("click",()=>toggle(emp,btn,status));
    row.append(info,btn);list.append(row);
  });
}
function loadEmployees(){
  const xhr=new XMLHttpRequest();xhr.open("GET",API);xhr.onload=()=>{if(xhr.status>=200&&xhr.status<300)render(JSON.parse(xhr.responseText));else message.textContent="Could not fetch employees.";};
  xhr.onerror=()=>message.textContent="Network error while loading employees.";xhr.send();
}
function toggle(emp,btn,status){
  const old=emp.status,next=old==="active"?"inactive":"active";
  emp.status=next;status.textContent=" — "+next;status.className=next==="active"?"success":"muted";btn.disabled=true;message.textContent="";
  const xhr=new XMLHttpRequest();xhr.open("PATCH",API+"/"+emp.id);xhr.setRequestHeader("Content-Type","application/json");
  xhr.onload=()=>{btn.disabled=false;if(xhr.status<200||xhr.status>=300){emp.status=old;status.textContent=" — "+old;status.className=old==="active"?"success":"muted";message.textContent="Update failed. Status was reverted."; }};
  xhr.onerror=()=>{btn.disabled=false;emp.status=old;status.textContent=" — "+old;status.className=old==="active"?"success":"muted";message.textContent="Network error. Status was reverted.";};
  xhr.send(JSON.stringify({status:next}));
}
loadEmployees();
