import { log } from "console";
import { expect, test } from "../../src/fixture/apiFixture";



let Token = process.env.API_TOKEN!;
let Auth_Header = {Authorization : `Bearer ${Token}`}

let userId : string;

test.describe.serial('verify gorest api ' , ()=>{

test('veriy get user test' ,{tag:"@fixApi11"}, async ({apiHelper})=>{

    let respons = await apiHelper.get(`/public/v2/users`, Auth_Header);

    expect.soft(respons.status).toBe(200);
    let arr = respons.body;

    expect.soft( arr.length).toBeGreaterThan(0);
 
    

})

test('veriy post user test' ,{tag:"@fixApiPost"}, async ({apiHelper})=>{

    
    
    let user = {

        name: 'purnav Bhattachahry',
        email: `purbnv${Date.now()}@pruva.example`,
        gender: 'male',
        status: 'inactive'

    }

    let response = await apiHelper.post(`/public/v2/users`,user, Auth_Header);


    userId = response.body.id;
    console.log(response.body.id);

    expect(response.status).toBe(201);

    expect(response.body.name).toBe(user.name)

}) 

test('veriy get created user' ,{tag:"@fixApiPost"}, async ({apiHelper})=>{

 
    let response = await apiHelper.get(`/public/v2/users/${userId}`, Auth_Header);

    expect(response.status).toBe(200);

}) 


test('veriy delete created user' ,{tag:"@fixApiDelete"}, async ({apiHelper})=>{

 
    let response = await apiHelper.delete(`/public/v2/users/${userId}`, Auth_Header);

    expect(response.status).toBe(204);

}) 

test('veriy get created user after delete' ,{tag:"@fixApiPost"}, async ({apiHelper})=>{

 
    let response = await apiHelper.get(`/public/v2/users/${userId}`, Auth_Header);

    expect(response.status).toBe(404);

}) 

})
