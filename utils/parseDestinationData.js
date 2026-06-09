export const parseDestinationData = (req, destinations, destinationType) => {
  const location = req.url.split('/').pop().toLowerCase();
  if(destinationType === 'continent'){
    const cleanContinent = location === 'northamerica' 
    ? 'north america' : location === 'southamerica' 
    ? 'south america' : location;
    const destination = destinations.filter(place => place.continent.toLowerCase() === cleanContinent);
    return destination;
  } else if (destinationType === 'country'){
    // console.log(place); 
    const destination = destinations.filter(place => place.country.toLowerCase().includes(location));
    // console.log(destination);
    return destination;
  }
}