import http from 'node:http'
import { getDataFromDB } from './database/db.js'
import { sendJSONResponse } from './utils/sendJSONResponse.js'
import { parseDestinationData } from './utils/parseDestinationData.js'

const server = http.createServer(async (req, res) => {
  const destinations = await getDataFromDB()

  const urlObj = new URL(req.url, `http://${req.headers.host}`);
  const queryObj = Object.fromEntries(urlObj.searchParams);
  // console.log(urlObj)
  
  if(urlObj.pathname === '/api' && req.method === 'GET'){
    console.log(queryObj);
    // res.writeHead(200, {'Content-Type': 'application/json'})
    // res.end(JSON.stringify(destinations))
    sendJSONResponse(res, 200, destinations);
  } else if (req.url.startsWith('/api/continent/') && req.method === 'GET'){
      const destination = parseDestinationData(req, destinations, 'continent');
      if(destination.length === 0){
        sendJSONResponse(res, 404, {error:'not found', message: 'Invalid continent'});
      } else {
        sendJSONResponse(res, 200, destination);
      }
  } else if (req.url.startsWith('/api/country/')){
      const destination = parseDestinationData(req, destinations, 'country');
      if(destination.length === 0){
        sendJSONResponse(res, 404, {error:'not found', message: 'Invalid country'});
      } else {
        sendJSONResponse(res, 200, destination);
      }
  } else {
    sendJSONResponse(res, 404, {error:'not found', message: 'Requested resource not found'});
  }
  // res.end('Hello World')
})

server.listen(3000, () => {
  console.log('Server is running on port 3000')
});
