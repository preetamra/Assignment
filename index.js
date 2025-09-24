import waypoints from './dummy-route.json';

document.addEventListener('DOMContentLoaded', () => {
    const playBtn = document.getElementById('playBtn');
    const pauseBtn = document.getElementById('pauseBtn');
    const coordsSpan = document.getElementById('coords');
    const speedSpan = document.getElementById('speed');
    const timestampSpan = document.getElementById('timestamp');

    let map;
    let vehicleMarker;
    let routeData = [];
    let currentIndex = 0;
    let simulationInterval = null;
    const SIMULATION_SPEED = 50;
    const MAPBOX_ACCESS_TOKEN = 'pk.eyJ1IjoicHJlZXRhbXJhbmdhZGFsIiwiYSI6ImNtZnhvc2libzA2ZmIya3IwZDN6b2I3dzgifQ.StsMr-2hupSLaWVpHRK1ww'; // NEW: PASTE YOUR TOKEN HERE

    async function initialize() {
        if (!waypoints || waypoints.length < 2) {
            console.error("Not enough waypoints in dummy-route.json. Need at least 2.");
            return;
        }

        // NEW: Fetch the detailed route from Mapbox first
        await fetchRouteGeometry();

        if (routeData.length === 0) {
            console.error("Failed to get route geometry from the API.");
            return;
        }

        initializeMap();
        setupEventListeners();
        updateMetadata(0);
    }
    
    async function fetchRouteGeometry() {
        console.log("[API] Fetching route geometry from Mapbox...");
        
        // Format coordinates for the API URL: longitude,latitude;longitude,latitude
        const coordsString = waypoints.map(p => `${p.longitude},${p.latitude}`).join(';');
        
        const apiUrl = `https://api.mapbox.com/directions/v5/mapbox/driving/${coordsString}?geometries=geojson&access_token=${MAPBOX_ACCESS_TOKEN}`;

        try {
            const response = await fetch(apiUrl);
            const data = await response.json();

            if (data.routes && data.routes.length > 0) {
              // The API returns a GeoJSON LineString. The coordinates are what we need.
              const coordinates = data.routes[0].geometry.coordinates;
              console.log(`[API] Success! Received a route with ${coordinates.length} detailed points.`);
                
              // Convert [longitude, latitude] back to {latitude, longitude} format
              routeData = coordinates.map(coord => ({ latitude: coord[1], longitude: coord[0] }));
            } else {
              console.error("[API] No routes found.", data);
            }
        } catch (error) {
            console.error("[API] Error fetching route:", error);
        }
    }


    // --- MAP SETUP ---
    function initializeMap() {
        const startPoint = routeData[0];
        map = L.map('map').setView([startPoint.latitude, startPoint.longitude], 14);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(map);

        const routeCoordinates = routeData.map(p => [p.latitude, p.longitude]);
        L.polyline(routeCoordinates, { color: 'blue', weight: 5, opacity: 0.8 }).addTo(map);

        const vehicleIcon = L.icon({
          iconUrl: 'https://cdn-icons-png.flaticon.com/512/684/684908.png',
          iconSize: [32, 32],
          iconAnchor: [16, 32],
      });

        vehicleMarker = L.marker([startPoint.latitude, startPoint.longitude], { icon: vehicleIcon }).addTo(map);
        map.fitBounds(routeCoordinates);
    }
    
    // --- SIMULATION LOGIC ---
    function moveVehicle() {
        if (currentIndex >= routeData.length - 1) {
            pauseSimulation();
            console.log("End of route reached.");
            return;
        }

        currentIndex++;
        const nextPoint = routeData[currentIndex];
        vehicleMarker.setLatLng([nextPoint.latitude, nextPoint.longitude]);
        
        // To Keep the marker in the center of the map as it moves
        // map.panTo([nextPoint.latitude, nextPoint.longitude]); 

        updateMetadata(currentIndex);
    }

    // --- UI & METADATA ---
    function updateMetadata(index) {
        const point = routeData[index];
        coordsSpan.textContent = `${point.latitude.toFixed(5)}, ${point.longitude.toFixed(5)}`;
        timestampSpan.textContent = 'N/A';
        speedSpan.textContent = 'N/A';
    }

    // --- CONTROLS & HELPERS
    function setupEventListeners() {
        playBtn.addEventListener('click', startSimulation);
        pauseBtn.addEventListener('click', pauseSimulation);
    }
    function startSimulation() {
        if (simulationInterval) return;
        simulationInterval = setInterval(moveVehicle, SIMULATION_SPEED);
        playBtn.disabled = true;
        pauseBtn.disabled = false;
    }
    function pauseSimulation() {
        clearInterval(simulationInterval);
        simulationInterval = null;
        playBtn.disabled = false;
        pauseBtn.disabled = true;
    }

    // --- START THE APP ---
    initialize();
});