(() => {
  const container = document.getElementById("travel-map");
  if (!window.L) return;

  const italian = document.documentElement.lang === "it";
  const places = [
    {
      name: "Villa Grandinetti",
      coordinates: [39.0093994, 16.1215179],
      side: "left",
      offset: [-12, 0],
      destination: "Villa Grandinetti Nocera Terinese Italy"
    },
    {
      name: "Lamezia Terme (SUF)",
      coordinates: [38.9064132, 16.2462073],
      side: "bottom",
      offset: [0, 12],
      destination: "Lamezia Terme International Airport"
    },
    {
      name: italian ? "Chiesa di San Teodoro" : "San Teodoro Church",
      coordinates: [38.412666, 15.9599168],
      side: "bottom",
      offset: [0, 12],
      destination: "Chiesa San Teodoro Martire Rizziconi Italy"
    },
    {
      name: "Reggio Calabria (REG)",
      coordinates: [38.0739829, 15.6538057],
      side: "right",
      offset: [12, 0],
      destination: "Reggio Calabria Airport"
    }
  ];

  container.hidden = false;
  const map = L.map(container, {
    scrollWheelZoom: false,
    zoomSnap: 0.1,
    zoomControl: false
  });
  L.control.zoom({
    position: "bottomleft",
    zoomInTitle: italian ? "Ingrandisci" : "Zoom in",
    zoomOutTitle: italian ? "Riduci" : "Zoom out"
  }).addTo(map);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(map);

  const bounds = L.latLngBounds(places.map(place => place.coordinates));
  function showPlaces() {
    map.fitBounds(bounds, { paddingTopLeft: [48, 48], paddingBottomRight: [90, 68] });
  }
  showPlaces();
  map.on("resize", showPlaces);

  for (const place of places) {
    const marker = L.marker(place.coordinates, {
      title: place.name,
      icon: L.divIcon({ className: "travel-pin", iconSize: [22, 22] })
    }).addTo(map);
    marker.getElement().setAttribute("aria-label", place.name);
    const directions = document.createElement("a");
    directions.href = "https://www.google.com/maps/dir/?api=1&destination=" +
      encodeURIComponent(place.destination);
    directions.textContent = italian ? "Ottieni indicazioni" : "Get directions";
    const popup = document.createElement("div");
    popup.append(place.name, document.createElement("br"), directions);
    marker.bindPopup(popup);
    marker.bindTooltip(place.name, {
      permanent: true,
      direction: place.side,
      offset: place.offset,
      interactive: true,
      className: "travel-label"
    });
  }
})();
