// routes.js

(function () {
  const routesData = {
    "New Delhi - Mumbai": [
      { trainName: "Rajdhani Express", trainNumber: "12951", classes: ["1A", "2A", "3A"], departure: "16:25", arrival: "08:15", duration: "15h 50m" },
      { trainName: "Duronto Express", trainNumber: "12269", classes: ["1A", "2A", "3A"], departure: "23:25", arrival: "16:15", duration: "16h 50m" },
      { trainName: "August Kranti Express", trainNumber: "12954", classes: ["1A", "2A", "3A", "SL"], departure: "17:40", arrival: "09:45", duration: "16h 5m" },
      { trainName: "Mewar Express", trainNumber: "12963", classes: ["1A", "2A", "3A", "SL"], departure: "19:00", arrival: "11:30", duration: "16h 30m" },
      { trainName: "Golden Temple Mail", trainNumber: "12904", classes: ["1A", "2A", "3A", "SL"], departure: "07:40", arrival: "00:15", duration: "16h 35m" }
    ],
    "Delhi - Kolkata": [
      { trainName: "Rajdhani Express", trainNumber: "12302", classes: ["1A", "2A", "3A"], departure: "16:55", arrival: "10:00", duration: "17h 5m" },
      { trainName: "Poorva Express", trainNumber: "12304", classes: ["1A", "2A", "3A", "SL"], departure: "17:40", arrival: "06:50", duration: "13h 10m" },
      { trainName: "Duronto Express", trainNumber: "12274", classes: ["1A", "2A", "3A"], departure: "12:40", arrival: "05:55", duration: "17h 15m" },
      { trainName: "Kalka Mail", trainNumber: "12312", classes: ["2A", "3A", "SL"], departure: "07:40", arrival: "05:45", duration: "22h 5m" },
      { trainName: "Sealdah Express", trainNumber: "12314", classes: ["2A", "3A", "SL"], departure: "19:15", arrival: "17:50", duration: "22h 35m" }
    ],
    "Chennai - Bangalore": [
      { trainName: "Brindavan Express", trainNumber: "12639", classes: ["CC", "2S"], departure: "07:50", arrival: "13:40", duration: "5h 50m" },
      { trainName: "Shatabdi Express", trainNumber: "12028", classes: ["EC", "CC"], departure: "17:30", arrival: "21:25", duration: "3h 55m" },
      { trainName: "Kaveri Express", trainNumber: "16021", classes: ["2A", "3A", "SL"], departure: "21:15", arrival: "04:30", duration: "7h 15m" },
      { trainName: "Mysore Express", trainNumber: "12609", classes: ["2A", "3A", "SL"], departure: "22:50", arrival: "06:20", duration: "7h 30m" },
      { trainName: "Double Decker Express", trainNumber: "22625", classes: ["CC"], departure: "07:25", arrival: "13:10", duration: "5h 45m" }
    ],
    "Hyderabad - Visakhapatnam": [
      { trainName: "Godavari Express", trainNumber: "12728", classes: ["2A", "3A", "SL"], departure: "17:30", arrival: "05:45", duration: "12h 15m" },
      { trainName: "Duronto Express", trainNumber: "22204", classes: ["1A", "2A", "3A"], departure: "20:00", arrival: "08:00", duration: "12h" },
      { trainName: "Visakha Express", trainNumber: "17016", classes: ["2A", "3A", "SL"], departure: "16:50", arrival: "06:15", duration: "13h 25m" },
      { trainName: "Vande Bharat Express", trainNumber: "20834", classes: ["EC", "CC"], departure: "05:45", arrival: "13:30", duration: "7h 45m" },
      { trainName: "East Coast Express", trainNumber: "18046", classes: ["SL", "3A", "2A"], departure: "08:30", arrival: "23:15", duration: "14h 45m" }
    ],
    "Jaipur - Delhi": [
      { trainName: "Ajmer Shatabdi", trainNumber: "12015", classes: ["CC", "EC"], departure: "06:10", arrival: "10:40", duration: "4h 30m" },
      { trainName: "Ashram Express", trainNumber: "12915", classes: ["1A", "2A", "3A", "SL"], departure: "23:55", arrival: "05:30", duration: "5h 35m" },
      { trainName: "Chetak Express", trainNumber: "12981", classes: ["2A", "3A", "SL"], departure: "19:45", arrival: "04:35", duration: "8h 50m" },
      { trainName: "Rajasthan Sampark Kranti", trainNumber: "22464", classes: ["2S", "SL", "3A"], departure: "22:20", arrival: "04:45", duration: "6h 25m" },
      { trainName: "Delhi Sarai Rohilla Express", trainNumber: "12463", classes: ["2S", "SL"], departure: "05:45", arrival: "10:35", duration: "4h 50m" }
    ]
  };

  // Flatten into array of train routes with source and destination
  window.routes = [];

  for (const routeKey in routesData) {
    const [source, destination] = routeKey.split(' - ');
    routesData[routeKey].forEach(train => {
      window.routes.push({ ...train, source, destination });
    });
  }
})();
