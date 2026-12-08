const filterButtons = document.querySelectorAll(".job-types [data-target]");
const searchForm = document.getElementById("job-search-form");
const searchInput = document.getElementById("job-search-input");
let selectedType = "all";
let searchTerm = new URLSearchParams(window.location.search)
    .get("q")
    ?.trim()
    .toLowerCase() || "";

searchInput.value = searchTerm;

const applyFilters = () => {
    const filteredJobs = categories.filter((job) => {
        const matchesType = selectedType === "all" || job.type === selectedType;
        const searchableText = [
            job.name,
            job.jobRole,
            job.workLocation,
            job.typeLabel
        ].join(" ").toLowerCase();
        const matchesSearch = searchableText.includes(searchTerm);

        return matchesType && matchesSearch;
    });

    displayitems(filteredJobs);
};

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        filterButtons.forEach((item) => item.classList.remove("active"));
        button.classList.add("active");

        selectedType = button.dataset.target;
        applyFilters();
    });
});

searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    searchTerm = searchInput.value.trim().toLowerCase();
    applyFilters();
});

searchInput.addEventListener("input", () => {
    searchTerm = searchInput.value.trim().toLowerCase();
    applyFilters();
});

applyFilters();
