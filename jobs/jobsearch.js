const categories = Array.from(jobCat);

const displayitems = (items) => {
    const Element=document.getElementById("jobcard");
    Element.innerHTML="";

    items.forEach((item) => {
        const {image, name, pay, typeLabel} = item;
        const jlist = document.createElement("li");
        jlist.className="job-box";
        jlist.innerHTML= `
        <img src="${image}" alt="logo">
                <h3>${name}</h3>
                <p>${pay}</p>
                <span>${typeLabel}</span>
        `;
        Element.appendChild(jlist)

        jlist.addEventListener('click', () => {
            window.location.href = `job-details.html?job=${item.index}`;
        })
    })
}

displayitems(categories);
