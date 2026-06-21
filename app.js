let studentName = document.getElementById("studentName");
let studentCnic = document.getElementById("studentCnic");
let studentCourse = document.getElementById("studentCourse");
let studentCampus = document.getElementById("studentCampus");
let studentImage = document.getElementById("studentImage");
let displayArea = document.getElementById("displayArea");

function buildIdCard() {
    if (!studentName.value.trim() || !studentCnic.value.trim()) {
        return showAlert("error", "Empty Fields", "Please enter your Name and CNIC.");
    }

    if (studentCourse.value === "Choose your course" || !studentCourse.value) {
        return showAlert("error", "Course Missing", "Please select your course from the list.");
    }

    if (studentCampus.value === "Choose your campus" || !studentCampus.value) {
        return showAlert("error", "Campus Missing", "Please select your campus.");
    }

    if (!studentImage.files[0]) {
        return showAlert("error", "Photo Missing", "Please upload a profile picture.");
    }

    let generatedPhotoUrl = URL.createObjectURL(studentImage.files[0]);
    let uniqueRollNum = "S-" + Math.floor(10000 + Math.random() * 90000);

    displayArea.innerHTML = `
        <div id="id-card">
            <div class="card-top">
                <h4>SMIT Student</h4>
                <p>Digital Identity Card</p>
            </div>
            
            <div class="card-avatar-box">
                <img src="${generatedPhotoUrl}" alt="Student Avatar">
            </div>

            <div class="card-details">
                <div class="detail-item">
                    <span class="detail-label">Full Name</span>
                    <span class="detail-value">${studentName.value.trim()}</span>
                </div>

                <div class="detail-item">
                    <span class="detail-label">Roll Number</span>
                    <span class="detail-value">${uniqueRollNum}</span>
                </div>

                <div class="detail-item">
                    <span class="detail-label">CNIC / B-Form</span>
                    <span class="detail-value">${studentCnic.value.trim()}</span>
                </div>

                <div class="detail-item">
                    <span class="detail-label">Enrolled Course</span>
                    <span class="detail-value">${studentCourse.value}</span>
                </div>

                <div class="detail-item">
                    <span class="detail-label">Campus Location</span>
                    <span class="detail-value">${studentCampus.value}</span>
                </div>
            </div>
        </div>
    `;

    studentName.value = "";
    studentCnic.value = "";
    studentCourse.selectedIndex = 0;
    studentCampus.selectedIndex = 0;
    studentImage.value = "";
}

function showAlert(icon, title, text) {
    Swal.fire({
        icon: icon,
        title: title,
        text: text,
        confirmButtonColor: '#1e3a8a'
    });
}