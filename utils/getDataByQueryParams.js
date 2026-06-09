export const getDataByQueryParams = (destinations, queryObj) => {
  const isValidParam = Object.keys(queryObj).some(key => ['continent', 'country', 'is_open_to_public'].includes(key));
  let filteredDestinations = destinations;
  if(isValidParam){
    if(queryObj.continent){
      filteredDestinations = filteredDestinations.filter(destination => destination.continent.toLowerCase() === queryObj.continent.toLowerCase());
    } 
    if(queryObj.country){
      filteredDestinations = filteredDestinations.filter(destination => destination.country.toLowerCase() === queryObj.country.toLowerCase());
    } 
    if(queryObj.is_open_to_public){
      filteredDestinations = filteredDestinations.filter(destination => String(destination.is_open_to_public) === queryObj.is_open_to_public);
    }
  } else {
    filteredDestinations = [];
  }
  return filteredDestinations;
}