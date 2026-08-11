function saveAttendance() {
    const successMsg = document.getElementById('success-msg');
    
    // Target date key for August 11, 2026 -> year: 2026, month: 7 (0-indexed), day: 11
    const dateKey = "2026-7-11"; 
    
    const studentStatuses = {};
    const studentItems = document.querySelectorAll('.student-item');

    studentItems.forEach(item => {
        const studentId = item.querySelector('span').textContent;
        const btn = item.querySelector('button');
        studentStatuses[studentId] = btn.dataset.status; // 'Present' or 'Absent'
    });

    // Load existing day records or initialize
    const allAttendance = JSON.parse(localStorage.getItem(`attendance_${dateKey}`)) || {};
    allAttendance[currentSubject] = studentStatuses;
    
    // Save back to localStorage for live student portal sync
    localStorage.setItem(`attendance_${dateKey}`, JSON.stringify(allAttendance));

    successMsg.textContent = "ATTENDANCE SAVED & SYNCED!";
    setTimeout(() => {
        successMsg.textContent = "";
    }, 3000);
}