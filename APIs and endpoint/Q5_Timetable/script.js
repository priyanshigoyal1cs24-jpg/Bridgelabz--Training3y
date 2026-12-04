const API="http://localhost:3005/timetable", daySelect=document.getElementById("day"), output=document.getElementById("timetable");
async function loadTimetable(){
 output.textContent="Loading...";
 try{
  const response=await fetch(`${API}?day=${encodeURIComponent(daySelect.value)}`);
  if(!response.ok)throw new Error("Request failed");
  const classes=await response.json();
  if(!classes.length){output.textContent="No classes today.";return;}
  output.innerHTML="<h2>"+daySelect.value+"</h2>"+classes.map(c=>
   `<div class="row"><strong>${c.subject}</strong><span>${c.faculty}</span><span>${c.time}</span></div>`
  ).join("");
 }catch(error){output.textContent="Unable to load timetable. Check JSON Server.";}
}
daySelect.addEventListener("change",loadTimetable);loadTimetable();
