document.querySelectorAll(".side-demo").forEach((demo)=>{
  const navItems=demo.querySelectorAll(".nav-item");
  const status=demo.querySelector(".page-status");
  const submenu=demo.querySelector(".submenu");
  navItems.forEach((item)=>{
    item.addEventListener("click",()=>{
      if(item.classList.contains("has-submenu")){
        const expanded=item.getAttribute("aria-expanded")==="true";
        item.setAttribute("aria-expanded",String(!expanded));
        submenu.hidden=expanded;
      }
      navItems.forEach(link=>link.classList.remove("active"));
      item.classList.add("active");
      const page=item.dataset.page;
      if(status)status.textContent=`${page} selected`;
    });
  });
  if(submenu){
    submenu.querySelectorAll("button").forEach(child=>{
      child.addEventListener("click",()=>{
        navItems.forEach(link=>link.classList.remove("active"));
        demo.querySelector('[data-page="Projects"]').classList.add("active");
        status.textContent=`${child.dataset.page} project selected`;
      });
    });
  }
});
document.querySelector(".profile-more").addEventListener("click",()=>{
  const info=document.querySelector(".premium-demo .page-status");
  info.textContent=info.textContent==="Profile menu opened"?"Dashboard selected":"Profile menu opened";
});