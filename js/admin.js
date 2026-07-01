/**
 * LUXEGLOW CONTROL DASHBOARD HUB MOTOR
 */

document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const user = document.getElementById("adminUser").value;
    const pass = document.getElementById("adminPass").value;

    if (user === "admin" && pass === "admin123") {
        document.getElementById("authBarrier").classList.add("hidden");
        initDashboardEngine();
    } else {
        alert("CRITICAL WARNING: System Authorization Credentials Incorrect.");
    }
});

function initDashboardEngine() {
    renderRecords();
    document.getElementById("searchBar").addEventListener("input", function(e) {
        renderRecords(e.target.value.toLowerCase());
    });
}

function renderRecords(filterQuery = "") {
    const targetBody = document.getElementById("adminTableBody");
    const data = JSON.parse(localStorage.getItem("luxe_bookings")) || [];
    targetBody.innerHTML = "";

    let total = data.length;
    let pending = 0;
    let confirmed = 0;

    data.forEach((record) => {
        if (record.status === "Pending") pending++;
        if (record.status === "Confirmed") confirmed++;

        if (filterQuery && !record.name.toLowerCase().includes(filterQuery)) return;

        const row = document.createElement("tr");
        row.innerHTML = `
            <td style="color: var(--color-gold); font-weight:600;">${record.id}</td>
            <td>${record.name}</td>
            <td>${record.service}</td>
            <td>${record.staff}</td>
            <td>${record.date} @ ${record.time}</td>
            <td style="color: ${record.status === 'Confirmed' ? '#00C851' : '#ffbb33'}">${record.status}</td>
            <td>
                <button class="action-btn btn-confirm" onclick="updateStatus('${record.id}', 'Confirmed')">Approve</button>
                <button class="action-btn btn-cancel" onclick="deleteRecord('${record.id}')">Purge</button>
            </td>
        `;
        targetBody.appendChild(row);
    });

    document.getElementById("m-total").innerText = total;
    document.getElementById("m-pending").innerText = pending;
    document.getElementById("m-confirmed").innerText = confirmed;
}

window.updateStatus = function(id, newStatus) {
    let data = JSON.parse(localStorage.getItem("luxe_bookings")) || [];
    data = data.map(item => {
        if (item.id === id) item.status = newStatus;
        return item;
    });
    localStorage.setItem("luxe_bookings", JSON.stringify(data));
    renderRecords();
};

window.deleteRecord = function(id) {
    if (confirm("Confirm absolute system removal authorization sequence?")) {
        let data = JSON.parse(localStorage.getItem("luxe_bookings")) || [];
        data = data.filter(item => item.id !== id);
        localStorage.setItem("luxe_bookings", JSON.stringify(data));
        renderRecords();
    }
};
