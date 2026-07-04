from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)

# Enable CORS for every route
CORS(app, resources={r"/*": {"origins": "*"}})

# ==========================================
# Temporary Complaint Data
# ==========================================
complaints = [
    {
        "id": 101,
        "category": "E-Waste",
        "area": "Chennai Central",
        "status": "Pending",
        "priority": "High",
        "date": "03-07-2026"
    },
    {
        "id": 102,
        "category": "Organic",
        "area": "Velachery",
        "status": "Resolved",
        "priority": "Low",
        "date": "02-07-2026"
    },
    {
        "id": 103,
        "category": "Medical",
        "area": "Tambaram",
        "status": "In Progress",
        "priority": "Medium",
        "date": "01-07-2026"
    }
]

# ==========================================
# Temporary User Data
# ==========================================
# ==========================================
# Temporary User Data
# ==========================================
users = [
    {
        "id": 1,
        "name": "Admin User",
        "email": "admin@swachhta.com",
        "password": "admin123",
        "phone": "9876543210",
        "role": "admin",
        "status": "Active"
    },
    {
        "id": 2,
        "name": "Officer Kumar",
        "email": "officer@swachhta.com",
        "password": "officer123",
        "phone": "9876543211",
        "role": "officer",
        "status": "Active"
    },
    {
        "id": 3,
        "name": "Rahul",
        "email": "rahul@gmail.com",
        "password": "rahul123",
        "phone": "9876543212",
        "role": "citizen",
        "status": "Inactive"
    }
]
# ==========================================
# Temporary Settings Data
# ==========================================
settings = {
    "fullName": "Admin User",
    "email": "admin@swachhta.com",
    "phone": "9876543210",
    "designation": "Administrator",

    "emailNotification": True,
    "smsNotification": False,
    "pushNotification": True,

    "aiWasteDetection": True,
    "aiRecommendation": True,
    "autoClassification": True,

    "language": "English",
    "theme": "Light Theme"
}
# ==========================================
# HOME
# ==========================================
@app.route("/", methods=["GET"])
def home():
    return jsonify({"message": "Swachhta AI Backend Running"})

# ==========================================
# GET COMPLAINTS
# ==========================================
@app.route("/complaints", methods=["GET"], strict_slashes=False)
def get_complaints():

    status = request.args.get("status")
    priority = request.args.get("priority")
    category = request.args.get("category")

    filtered = complaints

    if status and status != "All Status":
        filtered = [c for c in filtered if c["status"] == status]

    if priority and priority != "Priority":
        filtered = [c for c in filtered if c["priority"] == priority]

    if category and category != "Waste Type":
        filtered = [c for c in filtered if c["category"] == category]

    return jsonify(filtered)

# ==========================================
# ADD COMPLAINT
# ==========================================
@app.route("/complaints", methods=["POST"], strict_slashes=False)
def add_complaint():

    new_data = request.get_json()

    new_data["id"] = complaints[-1]["id"] + 1 if complaints else 101

    complaints.append(new_data)

    return jsonify(new_data), 201

# ==========================================
# UPDATE COMPLAINT
# ==========================================
@app.route("/complaints/<int:id>", methods=["PUT"], strict_slashes=False)
def update_complaint(id):

    data = request.get_json()

    for complaint in complaints:
        if complaint["id"] == id:
            complaint.update(data)
            return jsonify(complaint)

    return jsonify({"message": "Complaint Not Found"}), 404

# ==========================================
# DELETE COMPLAINT
# ==========================================
@app.route("/complaints/<int:id>", methods=["DELETE"], strict_slashes=False)
def delete_complaint(id):

    global complaints

    complaints = [c for c in complaints if c["id"] != id]

    return jsonify({"message": "Deleted Successfully"})

# ==========================================
# GET ALL USERS
# ==========================================
@app.route("/users", methods=["GET"], strict_slashes=False)
def get_users():
    return jsonify(users)

# ==========================================
# GET SINGLE USER
# ==========================================
@app.route("/users/<int:id>", methods=["GET"], strict_slashes=False)
def get_user(id):

    for user in users:
        if user["id"] == id:
            return jsonify(user)

    return jsonify({"message": "User Not Found"}), 404

# ==========================================
# ADD USER
# ==========================================
@app.route("/users", methods=["POST"], strict_slashes=False)
def add_user():

    new_user = request.get_json()

    new_user["id"] = users[-1]["id"] + 1 if users else 1

    users.append(new_user)

    return jsonify(new_user), 201

# ==========================================
# UPDATE USER
# ==========================================
@app.route("/users/<int:id>", methods=["PUT"], strict_slashes=False)
def update_user(id):

    data = request.get_json()

    for user in users:
        if user["id"] == id:
            user.update(data)
            return jsonify(user)

    return jsonify({"message": "User Not Found"}), 404

# ==========================================
# DELETE USER
# ==========================================
@app.route("/users/<int:id>", methods=["DELETE"], strict_slashes=False)
def delete_user(id):

    global users

    users = [u for u in users if u["id"] != id]

    return jsonify({"message": "Deleted Successfully"})
# ==========================================
# GET SETTINGS
# ==========================================
@app.route("/settings", methods=["GET"])
def get_settings():
    return jsonify(settings)
# ==========================================
# ANALYTICS
# ==========================================
@app.route("/analytics", methods=["GET"])
def analytics():

    total = len(complaints)

    resolved = len([c for c in complaints if c["status"] == "Resolved"])

    pending = len([c for c in complaints if c["status"] == "Pending"])

    categories = {}

    for complaint in complaints:
        cat = complaint["category"]
        categories[cat] = categories.get(cat, 0) + 1

    top_issue = max(categories, key=categories.get) if categories else "None"

    return jsonify({
        "total_complaints": total,
        "resolved": resolved,
        "pending": pending,
        "top_issue": top_issue
    })
# ==========================================
# LOGIN
# ==========================================
@app.route("/login", methods=["POST"])
def login():

    data = request.get_json()

    email = data.get("email")
    password = data.get("password")

    for user in users:

        if (
            user["email"] == email and
            user["password"] == password
        ):

            return jsonify({
                "id": user["id"],
                "name": user["name"],
                "email": user["email"],
                "phone": user["phone"],
                "role": user["role"],
                "status": user["status"]
            })

    return jsonify({
        "message": "Invalid Email or Password"
    }), 401
# ==========================================
# UPDATE SETTINGS
# ==========================================
@app.route("/settings", methods=["PUT"])
def update_settings():
    global settings

    data = request.json
    settings.update(data)

    return jsonify({
        "message": "Settings Updated Successfully",
        "settings": settings
    })
# ==========================================
# RUN SERVER
# ==========================================
if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)