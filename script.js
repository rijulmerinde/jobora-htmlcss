const btn= document.querySelectorAll(".job-types > *");
const job= document.querySelectorAll(".joblisting > *");
btn.forEach((item)=>{
    item.addEventListener("click",()=>{
        btn.forEach((item)=>{ 
            item.classList.remove("active");
        })
        item.classList.add("active");
        const target= item.getAttribute("data-target");
        job.forEach((item)=>{
            item.classList.add("delete");
            if(item.getAttribute("data-item") == target || target=="all"){
                item.classList.remove("delete");
            }   
        })
    })
})