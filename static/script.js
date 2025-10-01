function showAdmin() {
    document.getElementById('adminForm').classList.remove('hidden');
    document.getElementById('userForm').classList.add('hidden');
}

function showUser() {
    document.getElementById('userForm').classList.remove('hidden');
    document.getElementById('adminForm').classList.add('hidden');
}

function formatVehicle(vehicle) {
    vehicle = vehicle.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
    if(vehicle.length === 9) {
        return vehicle.slice(0,2)+' '+vehicle.slice(2,4)+' '+vehicle.slice(4,6)+' '+vehicle.slice(6);
    }
    return vehicle;
}

function saveDetails() {
    let name = document.getElementById('name').value.trim();
    let vehicle = document.getElementById('vehicle').value.trim();
    let dharshanam = document.getElementById('dharshanam').value;

    fetch('/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, vehicle, dharshanam })
    })
    .then(res => res.json())
    .then(data => {
        if(data.status === 'success'){
            alert('Saved! Vehicle No: ' + data.vehicle);
            document.getElementById('name').value = '';
            document.getElementById('vehicle').value = '';
        } else alert(data.message);
    });
}

function generateID() {
    let vehicle = document.getElementById('userVehicle').value.trim();

    fetch('/get', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ vehicle })
    })
    .then(res => res.json())
    .then(data => {
        if(data.status === 'success'){
            document.getElementById('idCardContainer').classList.remove('hidden');
            document.getElementById('qrImage').src = 'data:image/png;base64,' + data.qr;

            // Download ID as PNG
            html2canvas(document.getElementById('idCard')).then(canvas => {
                let link = document.createElement('a');
                link.download = formatVehicle(vehicle) + '_ID.png';
                link.href = canvas.toDataURL();
                link.click();
            });
        } else alert(data.message);
    });
}
