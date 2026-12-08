const filterButtons = document.querySelectorAll(".job-types [data-target]");

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        filterButtons.forEach((item) => item.classList.remove("active"));
        button.classList.add("active");

        const target = button.dataset.target;
        const filteredJobs = target === "all"
            ? categories
            : categories.filter((job) => job.type === target);

        displayitems(filteredJobs);
    });
});
