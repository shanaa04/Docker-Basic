from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)


@app.route("/")
def health():
    return jsonify({"status": "Flask backend is running"})


@app.route("/submit", methods=["POST"])
def submit():
    data = request.get_json(silent=True) or request.form.to_dict()

    name = (data.get("name") or "").strip()
    email = (data.get("email") or "").strip()
    message = (data.get("message") or "").strip()

    if not name or not email or not message:
        return jsonify({"success": False, "error": "All fields are required."}), 400

    return jsonify({
        "success": True,
        "message": f"Thanks {name}! We received your message.",
        "received": {
            "name": name,
            "email": email,
            "message": message,
            "message_length": len(message),
        },
    }), 200


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)