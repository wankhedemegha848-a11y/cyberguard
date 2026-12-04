
from flask import Flask, render_template, jsonify
from datetime import datetime
import psutil

app = Flask(__name__)

# CyberGuard Dashboard
@app.route("/")
def home():
    return render_template("index.html")


# Dashboard statistics API
@app.route("/api/stats")
def stats():
    return jsonify({
        "project": "CyberGuard",
        "threats_detected": 128,
        "active_alerts": 7,
        "network_activity": "Healthy",
        "system_health": "98%",
        "last_updated": datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    })


# Health check endpoint for Docker/Jenkins
@app.route("/health")
def health():
    return jsonify({
        "application": "CyberGuard",
        "status": "healthy"
    }), 200


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=False)
