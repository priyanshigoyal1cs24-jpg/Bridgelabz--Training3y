const API="http://localhost:3004";
async function loadDashboard(){
 const endpoints=["users","orders","products"];
 const results=await Promise.all(endpoints.map(async endpoint=>{
   try{const response=await fetch(`${API}/${endpoint}`);if(!response.ok)throw new Error(endpoint);return {endpoint,data:await response.json(),ok:true};}
   catch(error){return {endpoint,data:[],ok:false};}
 }));
 const failed=results.some(result=>!result.ok);
 document.getElementById("warning").textContent=failed?"Some data could not be loaded.":"";
 document.getElementById("dashboard").innerHTML=results.map(result=>
   `<section class="card"><h2>${result.endpoint[0].toUpperCase()+result.endpoint.slice(1)}</h2><p class="price" style="font-size:32px">${result.ok?result.data.length:"—"}</p><p class="muted">Total ${result.endpoint}</p></section>`
 ).join("");
}
loadDashboard();
