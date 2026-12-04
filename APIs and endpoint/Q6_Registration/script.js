const API="http://localhost:3006/users", form=document.getElementById("registrationForm"), message=document.getElementById("message");
form.addEventListener("submit",async event=>{
 event.preventDefault();message.className="muted";message.textContent="Checking email...";
 const user={name:document.getElementById("name").value.trim(),email:document.getElementById("email").value.trim().toLowerCase(),password:document.getElementById("password").value};
 try{
  const check=await axios.get(API,{params:{email:user.email}});
  if(check.data.length){message.className="error";message.textContent="This email is already registered.";return;}
  const response=await axios.post(API,user);
  message.className="success";message.textContent="Registration successful! User ID: "+response.data.id;form.reset();
 }catch(error){message.className="error";message.textContent="Registration failed. Make sure JSON Server is running.";}
});
