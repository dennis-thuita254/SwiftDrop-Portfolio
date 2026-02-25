function orderNow() {
    window.location.href = "rider.html";
}

document.addEventListener("DOMContentLoaded", function () {

    if (document.getElementById("map")) {

        // DARK MAP STYLE (Carto Dark)
        var map = L.map('map').setView([-1.286389, 36.817223], 14);

        L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap & CartoDB'
        }).addTo(map);

        let currentLat = -1.286389;
        let currentLng = 36.817223;

        // CUSTOMER DESTINATION (fixed location)
        let destinationLat = -1.292066;
        let destinationLng = 36.821945;

        // Custom Motorcycle Icon
        var bikeIcon = L.icon({
            iconUrl: "https://cdn-icons-png.flaticon.com/512/2972/2972185.png",
            iconSize: [40, 40]
        });

        var riderMarker = L.marker([currentLat, currentLng], { icon: bikeIcon }).addTo(map)
            .bindPopup("Rider");

        var destinationMarker = L.marker([destinationLat, destinationLng]).addTo(map)
            .bindPopup("Customer Destination");

        var routeCoords = [[currentLat, currentLng]];

        var routeLine = L.polyline(routeCoords, {
            color: 'yellow',
            weight: 4
        }).addTo(map);

        // ETA SYSTEM
        let eta = 30; // seconds
        let etaDisplay = document.createElement("div");
        etaDisplay.style.position = "absolute";
        etaDisplay.style.top = "90px";
        etaDisplay.style.right = "20px";
        etaDisplay.style.background = "#222";
        etaDisplay.style.padding = "10px 15px";
        etaDisplay.style.borderRadius = "8px";
        etaDisplay.style.color = "white";
        etaDisplay.innerHTML = "ETA: " + eta + " sec";
        document.body.appendChild(etaDisplay);

        let interval = setInterval(function () {

            // Move rider toward destination
            currentLat += (destinationLat - currentLat) * 0.05;
            currentLng += (destinationLng - currentLng) * 0.05;

            riderMarker.setLatLng([currentLat, currentLng]);

            routeCoords.push([currentLat, currentLng]);
            routeLine.setLatLngs(routeCoords);

            map.panTo([currentLat, currentLng]);

            // Update ETA
            eta--;
            etaDisplay.innerHTML = "ETA: " + eta + " sec";

            // DELIVERY COMPLETE
            if (eta <= 0) {
                clearInterval(interval);
                etaDisplay.innerHTML = "DELIVERY COMPLETED ✅";
                etaDisplay.style.background = "green";
                riderMarker.bindPopup("Delivered").openPopup();
            }

        }, 1000);
    }
});