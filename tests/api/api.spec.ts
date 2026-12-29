import { test, expect } from "@playwright/test";
import { log } from "console";


let authToken = {
    Authorization: 'Bearer 0ac102b617f52b65b5d9a63d20a4876c606d9a2c11ffff62cb3dbda4cd3b157d'
}

test('verify get user test', { tag: "@api" }, async ({ request }) => {


    let response = await request.get('https://gorest.co.in/public/v2/users', {
        headers: authToken
    })

    console.log(await response.json());

    console.log(response.status(), response.url());
    console.log(response.headers()['content-type']);
    console.log((await response.text()).slice(0, 500));


})


console.log("xxxxxxxxxxxxxxxxxxxxxxxxxxx");




test('verify get single user test', { tag: "@api1" }, async ({ request }) => {


    let response = await request.get('https://gorest.co.in/public/v2/users/8746087', {
        headers: authToken
    })

    console.log(await response.json());

    console.log(response.status(), response.url());
    //console.log(response.headers()['content-type']);
    //console.log((await response.text()).slice(0, 500));


})


test('verify get single user update test', { tag: "@api2" }, async ({ request }) => {



    let user = {

        name: 'Pooja Bhattachahry',
        email: 'pooja_bhat_43@bose.example',
        gender: 'female',
        status: 'active'

    }
    let response = await request.put('https://gorest.co.in/public/v2/users/8746087', {
        headers: authToken,
        data: user

    })

    console.log(await response.json());

    console.log(response.status(), response.url() , response.statusText());



})



 let userpost = {

        name: 'ritu1 Bhattachahry',
        email: 'ritu1@bose.example',
        gender: 'female',
        status: 'inactive'

    }

test('verify create user test', { tag: "@api3" }, async ({ request }) => {

    let response = await request.post('https://gorest.co.in/public/v2/users', {
        headers: authToken,
        data: userpost

    })

    let jsonBody  = await response.json();
    let id = jsonBody.id;


    console.log("id " , id);
    
    console.log(await response.json());


    console.log(response.status(), response.url() , response.statusText());
    //console.log(response);

})


test('verify delete user test', { tag: "@api4" }, async ({ request }) => {

    let response = await request.delete('https://gorest.co.in/public/v2/users/8747904', {
        headers: authToken,
       

    })
    console.log(response.status(), response.url() , response.statusText());

})

