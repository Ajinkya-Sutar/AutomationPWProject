import test, { expect } from "@playwright/test";
import { ALL } from "dns";


let OAUTH_CONFIG = {

    client_id: process.env.CLIENT_ID,
    client_secret: process.env.CLIENT_SECRET,
    grant_type: process.env.GRANT_TYPE

}
let accessToken: string;


// test('Verify valid access token '  , async({request})=>{
//     let baseURL = 'https://amadeus-api.mock.beeceptor.com';
//     let endPoint = '/v1/security/oauth2/token'

//     let response = await request.post(`${baseURL}${endPoint}`  ,{

//         form : {
//             "client_id"  : OAUTH_CONFIG.client_id !,
//             "client_secret" : OAUTH_CONFIG.client_secret !,
//             "grant_type" :OAUTH_CONFIG.grant_type !

//         }

//     })

//     let responseBody = await response.json();
//     expect(response.status()).toBe(200);
//     accessToken = responseBody.access_token;
//     console.log(accessToken);

// })


test('verify get location data ', async ({ request }) => {

    //https://amadeus-api.mock.beeceptor.com/v1/reference-data/locations?subType=CITY&keyword=MUC


    const queryParam = new URLSearchParams();

    queryParam.append('subType', 'CITY');
    queryParam.append('subType', 'AIRPORT');
    queryParam.append('keyword', 'MUC');

    let response = await request.get('https://amadeus-api.mock.beeceptor.com/v1/reference-data/locations', {

        params: queryParam
    });

    let responseBody = await response.json();

    console.log('responseBody ', responseBody);

    console.log(responseBody.data[0].rank);

    const allRanks = responseBody.data.map((item: any) => item.rank);

    console.log('All ranks:', allRanks);
    


   



})