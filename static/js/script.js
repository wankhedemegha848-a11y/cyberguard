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
