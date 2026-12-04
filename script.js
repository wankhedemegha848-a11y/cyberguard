
async function loadDashboard() {
    try {
        const response = await fetch("/api/stats");

        if (!response.ok) {
            throw new Error("Unable to fetch dashboard data");
        }

        const data = await response.json();

        document.getElementById("threats-count").textContent =
            data.threats_detected;

        document.getElementById("alerts-count").textContent =
            data.active_alerts;

        document.getElementById("network-status").textContent =
            data.network_activity;

        document.getElementById("system-health").textContent =
            data.system_health;

    } catch (error) {
        console.error("Dashboard error:", error);
    }
}

// Create threat activity chart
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
        },

        options: {
            responsive: true,

            plugins: {
                legend: {
                    labels: {
                        color: "#e5e7eb"
                    }
                }
            },

            scales: {
                x: {
                    ticks: {
                        color: "#94a3b8"
                    },
                    grid: {
                        color: "#263247"
                    }
                },

                y: {
                    beginAtZero: true,
                    ticks: {
                        color: "#94a3b8"
                    },
                    grid: {
                        color: "#263247"
                    }
                }
            }
        }
    });
}

// Load dashboard when page opens
document.addEventListener("DOMContentLoaded", function () {
    loadDashboard();
    createThreatChart();
});
