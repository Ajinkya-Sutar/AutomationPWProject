
import { expect, test } from "../../src/fixture/apiFixture";

import type { ApiHelper } from '../../src/api/ApiHelper';

let Token = process.env.API_TOKEN!;
let Auth_Header = {Authorization : `Bearer ${Token}`}


async function createUser(apiHelper : ApiHelper){

    let userData=
    {
        name: "Brett_Borer23",
        email: `Apiautomation_Arch.Lubowitz${Date.now()}@gmail.com`,
        gender: "male",
        status: "active"
    }

    let response = await apiHelper.post('/public/v2/users' , userData , Auth_Header);

    return response.body;
   

}



//Test 1 create a user test  + cerify: AAA

//Post ---> userID--->get --->UserID----> verify


test('post -->get--->verify' , async ({apiHelper})=>{
//create user
let responseBody = await createUser(apiHelper);
//get User
let reponse = await apiHelper.get(`/public/v2/users/${responseBody.id}` , Auth_Header);
expect(reponse.status).toBe(200);
expect(reponse.body.name).toBe('Brett_Borer23');

})


test('post -->put-->get--->verify' , async ({apiHelper})=>{

//create user
let responseBody = await createUser(apiHelper);
//update user
let userData=
    {
        name: "monster verse",
       
        status: "inactive"
    }
await apiHelper.put(`/public/v2/users/${responseBody.id}` , userData , Auth_Header);
//get User
let reponse = await apiHelper.get(`/public/v2/users/${responseBody.id}` , Auth_Header);
expect(reponse.status).toBe(200);
expect(reponse.body.name).toBe('monster verse');


})

test('post -->delete-->get--->verify' , async ({apiHelper})=>{

//create user
let responseBody = await createUser(apiHelper);
//delete user
let responseAfterDelete = await apiHelper.delete(`/public/v2/users/${responseBody.id}`, Auth_Header);
expect(responseAfterDelete.status).toBe(204);
//get User
let reponse = await apiHelper.get(`/public/v2/users/${responseBody.id}` , Auth_Header);
expect(reponse.status).toBe(404);
expect(reponse.body.message).toBe('Resource not found');



})
