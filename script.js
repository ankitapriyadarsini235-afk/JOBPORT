console.log("script loaded");

/* =========================
   DARK MODE
========================= */

const themeToggle =
document.getElementById("themeToggle");

if(localStorage.getItem("theme")==="dark"){

    document.body.classList.add("dark-mode");

    if(themeToggle){

        themeToggle.textContent="☀️";

    }

}

if(themeToggle){

    themeToggle.addEventListener("click",()=>{

        document.body.classList.toggle("dark-mode");

        if(
        document.body.classList.contains(
        "dark-mode"
        )
        ){

            localStorage.setItem(
            "theme",
            "dark"
            );

            themeToggle.textContent="☀️";

        }

        else{

            localStorage.setItem(
            "theme",
            "light"
            );

            themeToggle.textContent="🌙";

        }

    });

}


/* =========================
   SEARCH JOBS
========================= */

const searchBtn = document.getElementById("searchBtn");

if(searchBtn){

    searchBtn.addEventListener("click",()=>{

        const searchValue =
        document.getElementById("jobSearch")
        .value
        .toLowerCase();

        const jobs =
        document.querySelectorAll(".job-card");

        jobs.forEach(job=>{

            const title =
            job.querySelector("h3")
            .textContent
            .toLowerCase();

            if(title.includes(searchValue)){
                job.style.display="block";
            }
            else{
                job.style.display="none";
            }

        });

    });

}

/* =========================
   SAVE JOBS
========================= */

const saveButtons =
document.querySelectorAll(".save-btn");

saveButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        const jobCard =
        button.closest(".job-card");

        const title =
        jobCard.querySelector("h3").textContent;

        const details =
        jobCard.querySelectorAll("p");

        const company =
        details[0]?.textContent || "";

        const salary =
        details[1]?.textContent || "";

        const location =
        details[2]?.textContent || "";

        const jobData = {

            title,
            company,
            salary,
            location

        };

        let savedJobs =
        JSON.parse(
        localStorage.getItem("savedJobs")
        ) || [];

        const alreadySaved =
        savedJobs.some(
        job => job.title === title
        );

        if(!alreadySaved){

            savedJobs.push(jobData);

            localStorage.setItem(
            "savedJobs",
            JSON.stringify(savedJobs)
            );

            alert(
            "Job Saved Successfully ❤️"
            );

        }

        else{

            alert(
            "Job Already Saved"
            );

        }

    });

});

/* =========================
   APPLY NOW
========================= */

const applyButtons =
document.querySelectorAll(".apply-btn");

applyButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        const user =
        sessionStorage.getItem("loggedIn");

        if(user !== "true"){

            alert(
            "Please Register First\n\nAlready Registered?\nLogin Here"
            );

            window.location.href =
            "registration.html";

        }

        else{

            alert(
            "Application Submitted Successfully"
            );

        }

    });

});

/* =========================
   RESUME UPLOAD
========================= */

const resumeUploadBtn =
document.getElementById("uploadResumeBtn");

if(uploadBtn){

    uploadBtn.addEventListener("click",()=>{

        const file =
        document.getElementById(
        "resumeUpload"
        ).files[0];

        const status =
        document.getElementById(
        "uploadStatus"
        );

        if(file){

            localStorage.setItem(
            "resumeName",
            file.name
            );

            status.innerHTML =
            "✅ Resume Uploaded Successfully";

        }

        else{

            status.innerHTML =
            "❌ Please Select A Resume";

        }

    });

}

/* =========================
   SESSION LOGOUT
========================= */

window.addEventListener("beforeunload",()=>{

    sessionStorage.setItem(
    "visited",
    "true"
    );

});

/* =========================
   SHOW USER POSTED JOBS
========================= */

const postedJobsContainer =
document.getElementById(
"postedJobsContainer"
);

if(postedJobsContainer){

    let postedJobs =
    JSON.parse(
    localStorage.getItem("postedJobs")
    ) || [];

    postedJobs.forEach(job=>{

        postedJobsContainer.innerHTML += `

        <div class="job-card">

            <h3>${job.title}</h3>

            <p>🏢 ${job.company}</p>

            <p>📍 ${job.location}</p>

            <p>💰 ${job.salary}</p>

            <p>${job.description}</p>

            <button class="apply-btn">
                Apply Now
            </button>

            <button class="save-btn">
                Save Job
            </button>

        </div>

        `;

    });

}