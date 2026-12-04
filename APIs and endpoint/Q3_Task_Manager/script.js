$(function(){
 const API="http://localhost:3003/tasks";
 function loadTasks(){
   const filter=$("#filter").val(), params={};
   if(["low","medium","high"].includes(filter))params.priority=filter;
   if(filter==="completed")params.completed=true;
   $("#message").text("Loading tasks...");
   $.ajax({url:API,method:"GET",data:params,dataType:"json"})
    .done(tasks=>{
      const $list=$("#tasks").empty();
      if(!tasks.length){$list.html('<p class="muted">No tasks found.</p>');return;}
      tasks.forEach(task=>{
        const $row=$("<div>").addClass("row");
        const $label=$("<label>").css("margin","0").text(`${task.title} (${task.priority} priority)`);
        const $check=$("<input>",{type:"checkbox",checked:task.completed}).css("margin-right","10px");
        $check.on("change",function(){
          const old=task.completed,next=this.checked;task.completed=next;
          $.ajax({url:API+"/"+task.id,method:"PATCH",contentType:"application/json",data:JSON.stringify({completed:next})})
           .fail(()=>{task.completed=old;$check.prop("checked",old);$("#message").text("Could not update task. Please try again.");});
        });
        $label.prepend($check);$row.append($label);$list.append($row);
      });
    }).fail(()=>{$("#tasks").html('<p class="error">Unable to load tasks.</p>');})
      .always(()=>{if($("#message").text()==="Loading tasks...")$("#message").text("");});
 }
 $("#filter").on("change",loadTasks);loadTasks();
});
