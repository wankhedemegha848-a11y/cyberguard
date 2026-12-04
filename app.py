
from flask import Flask, render_template, jsonify
from datetime import datetime
import psutil

app = Flask(__name__)

# CyberGuard Dashboard
@app.route("/api/stats")
def stats():
    uptime_seconds = int(datetime.now().timestamp() - psutil.boot_time())

    days, remainder = divmod(uptime_seconds, 86400)
    hours, remainder = divmod(remainder, 3600)
    minutes = remainder // 60

    return jsonify({
        "cpu_usage": psutil.cpu_percent(interval=1),
        "memory_usage": psutil.virtual_memory().percent,
        "disk_usage": psutil.disk_usage('/').percent,
        "uptime": f"{days} days, {hours} hours, {minutes} minutes",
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
