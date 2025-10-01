from flask import Flask, render_template, request, jsonify
from flask_cors import CORS
import qrcode
import io
import base64
import json

app = Flask(__name__)
CORS(app)

# In-memory storage (for demo). For production, use database
records = {}

def format_vehicle(vehicle):
    vehicle = ''.join(filter(str.isalnum, vehicle)).upper()
    if len(vehicle) == 9:
        return f"{vehicle[:2]} {vehicle[2:4]} {vehicle[4:6]} {vehicle[6:]}"
    return vehicle

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/save', methods=['POST'])
def save():
    data = request.json
    name = data.get('name')
    vehicle = format_vehicle(data.get('vehicle'))
    dharshanam = data.get('dharshanam')

    if not name or not vehicle:
        return jsonify({'status': 'error', 'message': 'Missing fields'}), 400

    records[vehicle] = {'name': name, 'vehicle': vehicle, 'dharshanam': dharshanam}
    return jsonify({'status': 'success', 'vehicle': vehicle})

@app.route('/get', methods=['POST'])
def get_id():
    data = request.json
    vehicle_input = format_vehicle(data.get('vehicle'))
    record = records.get(vehicle_input)
    if not record:
        return jsonify({'status': 'error', 'message': 'Vehicle not found'}), 404

    # Prepare QR data with all info
    qr_data = json.dumps({
        'name': record['name'],
        'vehicle': record['vehicle'],
        'dharshanam': record['dharshanam']
    })

    # Generate QR code image
    qr = qrcode.QRCode(box_size=10, border=2)
    qr.add_data(qr_data)
    qr.make(fit=True)
    img = qr.make_image(fill_color="black", back_color="white")

    buffered = io.BytesIO()
    img.save(buffered, format="PNG")
    img_str = base64.b64encode(buffered.getvalue()).decode()

    return jsonify({'status': 'success', 'qr': img_str})

if __name__ == '__main__':
    app.run(debug=True)
