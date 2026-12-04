async function loadDashboard() {
    try {
        const response = await fetch("/api/stats");

        if (!response.ok) {
            throw new Error("Unable to fetch system metrics");
        }

        const data = await response.json();

        document.getElementById("cpu-usage").textContent =
            data.cpu_usage + "%";

        document.getElementById("memory-usage").textContent =
            data.memory_usage + "%";

        document.getElementById("disk-usage").textContent =
            data.disk_usage + "%";

        document.getElementById("system-uptime").textContent =
            data.uptime;

    } catch (error) {
        console.error("Monitoring error:", error);
    }
}
function createThreatChart() {
    const canvas = document.getElementById("threatChart");

    if (!canvas || typeof Chart === "undefined") {
        return;
    }

    new Chart(canvas, {
        type: "line",
        data: {
            labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
            datasets: [{
                label: "Detected Threats",
                data: [12, 19, 8, 25, 16, 30, 22],
                borderColor: "#38bdf8",
                backgroundColor: "rgba(56, 189, 248, 0.15)",
                fill: true,
                tension: 0.4
            }]
        }
    });
}
