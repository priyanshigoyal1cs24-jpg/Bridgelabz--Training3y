$(function(){
  let timer;
  function loadProducts(value){
    $("#loading").prop("hidden",false);
    $.ajax({url:"http://localhost:3001/products",method:"GET",data:{q:value},dataType:"json"})
      .done(function(products){
        const $results=$("#results").empty();
        if(!products.length){$results.html('<p class="muted">No products found</p>');return;}
        products.forEach(p=>$results.append(`<article class="card product"><img src="${p.image}" alt="${p.name}"><h3>${p.name}</h3><p class="price">₹${p.price}</p></article>`));
      })
      .fail(()=>$("#results").html('<p class="error">Unable to load products. Check JSON Server.</p>'))
      .always(()=>$("#loading").prop("hidden",true));
  }
  $("#search").on("input",function(){clearTimeout(timer);const value=$(this).val().trim();timer=setTimeout(()=>loadProducts(value),250);});
  loadProducts("");
});
