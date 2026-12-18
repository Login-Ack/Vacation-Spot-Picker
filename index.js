const location = [ "Chicago, Illinois", "Tokyo, Japan", "Paris, France", "London, United Kingdom", "Sydney, Australia", "Cairo, Egypt",
      "Rio de Janeiro, Brazil", "Barcelona, Spain", "Bangkok, Thailand", "New York City, New York", "Rome, Italy", "Dubai, United Arab Emirates",
      "Istanbul, Turkey", "Moscow, Russia", "Los Angeles, California", "Toronto, Canada", "Buenos Aires, Argentina", "Cape Town, South Africa", "Singapore", "Hong Kong", 
      "Amsterdam, Netherlands", "Seoul, South Korea", "Mexico City, Mexico", "Mumbai, India", "Berlin, Germany", "Lisbon, Portugal", "Athens, Greece", "Stockholm, Sweden",
      "Vienna, Austria", "Prague, Czech Republic", "Helsinki, Finland", "Oslo, Norway", "Copenhagen, Denmark", "Brussels, Belgium", "Warsaw, Poland", "Budapest, Hungary", 
      "Dublin, Ireland", "Edinburgh, Scotland", "Reykjavik, Iceland", "Kuala Lumpur, Malaysia", "Manila, Philippines", "Jakarta, Indonesia", "Lima, Peru"
    ];


const vacationSpots = () => {
  return location[Math.floor(Math.random() * location.length)];
};

console.log(`You should visit: ${vacationSpots()}.`);

