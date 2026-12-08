const params = new URLSearchParams(window.location.search);
const selectedIndex = Number(params.get("job"));
const selectedJob = jobCat.find((job) => job.index === selectedIndex) || jobCat[0];

document.getElementById("job-company-image").src = selectedJob.image;
document.getElementById("job-company-image").alt = `${selectedJob.name} logo`;
document.getElementById("job-name").textContent = selectedJob.name;
document.getElementById("job-location").textContent = selectedJob.workLocation;

document.getElementById("job-details-content").innerHTML = `
    <section class="job-description">
        <h2>Job Description</h2>
        <p>${selectedJob.jobDescription}</p>
    </section>

    <section class="job-eligibility">
        <h2>Eligibility Criteria</h2>
        <p><strong>Experience:</strong> ${selectedJob.eligibility.experience}</p>
        <p><strong>Education:</strong> ${selectedJob.eligibility.education}</p>
    </section>

    <div class="job-detail-grid">
        <div class="job-detail-item">
            <i class="bx bx-user-check"></i>
            <h3>Vacancy</h3>
            <p>${selectedJob.vacancy}</p>
        </div>
        <div class="job-detail-item">
            <i class="bx bx-briefcase"></i>
            <h3>Position</h3>
            <p>${selectedJob.jobRole}</p>
        </div>
        <div class="job-detail-item">
            <i class="bx bx-time-five"></i>
            <h3>Hours</h3>
            <p>${selectedJob.workHours}</p>
        </div>
        <div class="job-detail-item">
            <i class="bx bx-wallet"></i>
            <h3>Salary</h3>
            <p>${selectedJob.pay}</p>
        </div>
        <div class="job-detail-item">
            <i class="bx bx-map"></i>
            <h3>Location</h3>
            <p>${selectedJob.workLocation}</p>
        </div>
        <div class="job-detail-item">
            <i class="bx bx-category"></i>
            <h3>Job Type</h3>
            <p>${selectedJob.typeLabel}</p>
        </div>
    </div>
`;
