// Mock Data
let students = [
    { id: 101, name: "John Doe", class: "Class 10", section: "A", parent: "Michael Doe" },
    { id: 102, name: "Jane Smith", class: "Class 9", section: "B", parent: "Sarah Smith" },
    { id: 103, name: "Sam Wilson", class: "Class 10", section: "A", parent: "Paul Wilson" },
    { id: 104, name: "Emily Clark", class: "Class 8", section: "C", parent: "Linda Clark" },
    { id: 105, name: "Daniel Brown", class: "Class 10", section: "B", parent: "David Brown" },
];

document.addEventListener('DOMContentLoaded', () => {
    // 1. Sidebar Navigation
    const menuItems = document.querySelectorAll('.sidebar-menu li');
    const sections = document.querySelectorAll('.view-section');

    menuItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            // Remove active class from all
            menuItems.forEach(i => i.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));

            // Add active to clicked
            item.classList.add('active');
            const viewId = item.getAttribute('data-view');
            document.getElementById(`${viewId}-view`).classList.add('active');
        });
    });

    // 2. Render Charts (Using Chart.js)
    const ctxAttendance = document.getElementById('attendanceChart').getContext('2d');
    new Chart(ctxAttendance, {
        type: 'line',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
            datasets: [{
                label: 'Attendance %',
                data: [92, 95, 88, 93, 90],
                borderColor: '#6C63FF',
                backgroundColor: 'rgba(108, 99, 255, 0.2)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { display: false } },
            scales: { y: { beginAtZero: true, max: 100 } }
        }
    });

    const ctxDistribution = document.getElementById('distributionChart').getContext('2d');
    new Chart(ctxDistribution, {
        type: 'doughnut',
        data: {
            labels: ['Class 8', 'Class 9', 'Class 10'],
            datasets: [{
                data: [300, 450, 500],
                backgroundColor: ['#2af598', '#009efd', '#6C63FF']
            }]
        },
        options: {
            responsive: true
        }
    });

    // 3. Render Students Table
    const tableBody = document.getElementById('students-table-body');

    function renderTable() {
        tableBody.innerHTML = '';
        students.forEach(student => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>#${student.id}</td>
                <td>${student.name}</td>
                <td>${student.class}</td>
                <td>${student.section}</td>
                <td>${student.parent}</td>
                <td>
                    <button class="action-btn edit-btn" onclick="alert('Edit feature coming quickly!')"><i class="fa-solid fa-pen"></i></button>
                    <button class="action-btn delete-btn" onclick="deleteStudent(${student.id})"><i class="fa-solid fa-trash"></i></button>
                </td>
            `;
            tableBody.appendChild(tr);
        });
    }
    renderTable();

    // 4. Add Student Modal Logic
    const modal = document.getElementById('student-modal');
    const addBtn = document.getElementById('add-student-btn');
    const closeBtn = document.querySelector('.close-modal');
    const form = document.getElementById('add-student-form');

    addBtn.addEventListener('click', () => modal.style.display = 'flex');
    closeBtn.addEventListener('click', () => modal.style.display = 'none');
    window.addEventListener('click', (e) => {
        if (e.target === modal) modal.style.display = 'none';
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('student-name').value;
        const sClass = document.getElementById('student-class').value;
        const section = document.getElementById('student-section').value;
        const parent = document.getElementById('student-parent').value;

        const newStudent = {
            id: students.length + 101,
            name: name,
            class: `Class ${sClass}`,
            section: section,
            parent: parent
        };

        students.push(newStudent);
        renderTable();
        modal.style.display = 'none';
        form.reset();

        // Update stats counter (visual only)
        const totalStudentsEl = document.querySelector('.card-1 .counter');
        totalStudentsEl.innerText = parseInt(totalStudentsEl.innerText) + 1;
    });

    // 5. Delete Student
    window.deleteStudent = (id) => {
        if (confirm('Are you sure you want to delete this student?')) {
            students = students.filter(s => s.id !== id);
            renderTable();
            // Update stats
            const totalStudentsEl = document.querySelector('.card-1 .counter');
            totalStudentsEl.innerText = parseInt(totalStudentsEl.innerText) - 1;
        }
    };

    // 6. Mobile Sidebar Toggle
    const toggleBtn = document.querySelector('.toggle-sidebar');
    const sidebar = document.querySelector('.sidebar');
    toggleBtn.addEventListener('click', () => {
        sidebar.classList.toggle('open');
    });

    // 7. Initialize Animated Counters
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        let count = 0;
        const inc = target / 50;
        const update = () => {
            count += inc;
            if (count < target) {
                counter.innerText = Math.ceil(count);
                requestAnimationFrame(update);
            } else {
                counter.innerText = target;
            }
        };
        update();
    });
});
