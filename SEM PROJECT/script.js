const weeklySchedule = {
    1: [ // Monday
        { name: "Verbal Reasoning" },
        { name: "COA" },
        { name: "TBVP" },
        { name: "DSA" },
        { name: "OS" }
    ],
    2: [ // Tuesday
        { name: "TBVP" },
        { name: "UHV" },
        { name: "APP" },
        { name: "COA" },
        { name: "OS" }
    ],
    3: [ // Wednesday
        { name: "COA" },
        { name: "OS" },
        { name: "TBVP" },
        { name: "DSA" },
        { name: "COA" },
        { name: "APP" }
    ],
    4: [ // Thursday
        { name: "DSA" },
        { name: "OS" }
    ],
    5: [ // Friday
        { name: "UHV" },
        { name: "TBVP" },
        { name: "OS" },
        { name: "Professional Ethics" }
    ]
};

let currentYear = 2026;
let currentMonth = 7; // August

const monthNames = ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE", "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"];

function renderCalendar(year, month) {
    const grid = document.getElementById('calendar-grid');
    document.getElementById('month-year-label').textContent = `${monthNames[month]} ${year}`;

    const headers = Array.from(grid.querySelectorAll('.day-name'));
    grid.innerHTML = '';
    headers.forEach(h => grid.appendChild(h));

    const firstDayIndex = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    for (let i = 0; i < firstDayIndex; i++) {
        const empty = document.createElement('div');
        grid.appendChild(empty);
    }

    for (let day = 1; day <= totalDays; day++) {
        const cell = document.createElement('div');
        cell.classList.add('calendar-day');
        cell.textContent = day;

        const dateObj = new Date(year, month, day);
        const dayOfWeek = dateObj.getDay();

        if (dayOfWeek >= 1 && dayOfWeek <= 5) {
            cell.classList.add('has-classes');
            cell.addEventListener('click', () => showDayAttendance(year, month, day, dayOfWeek));
        } else {
            cell.addEventListener('click', () => showFreeDay(day));
        }

        grid.appendChild(cell);
    }
}

function showDayAttendance(year, month, day, dayOfWeek) {
    const panelTitle = document.getElementById('panel-instructions');
    const subjectList = document.getElementById('subject-list');
    
    panelTitle.style.display = 'none';
    document.querySelector('#info-panel h3').textContent = `DATE: ${day} ${monthNames[month]} ${year}`;
    
    subjectList.innerHTML = '';
    const classes = weeklySchedule[dayOfWeek] || [];

    const dateKey = `${year}-${month}-${day}`;
    const savedAttendance = JSON.parse(localStorage.getItem(`attendance_${dateKey}`)) || {};

    classes.forEach(cls => {
        const li = document.createElement('li');
        li.classList.add('subject-item');
        
        // Uses your correct registration ID matching the professor portal range
        const studentId = "RA2511026020462"; 
        let status = "UNMARKED";
        let statusClass = "status-free";

        if (savedAttendance[cls.name] && savedAttendance[cls.name][studentId]) {
            status = savedAttendance[cls.name][studentId].toUpperCase();
            statusClass = status === 'PRESENT' ? 'status-present' : 'status-absent';
        }

        li.innerHTML = `<span>${cls.name}</span> <span class="${statusClass}">[${status}]</span>`;
        subjectList.appendChild(li);
    });
}

function showFreeDay(day) {
    const panelTitle = document.getElementById('panel-instructions');
    const subjectList = document.getElementById('subject-list');
    
    panelTitle.style.display = 'none';
    document.querySelector('#info-panel h3').textContent = `DATE: ${day} AUGUST 2026`;
    
    subjectList.innerHTML = `<li class="subject-item"><span class="status-free">WEEKEND - NO CLASSES</span></li>`;
}

function changeMonth(direction) {
    currentMonth += direction;
    if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    } else if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }
    renderCalendar(currentYear, currentMonth);
}

renderCalendar(currentYear, currentMonth);