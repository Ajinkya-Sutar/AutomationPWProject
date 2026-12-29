

import {test ,expect} from '../../src/fixture/apiFixture';

import Ajv from 'ajv'; //Another Json schema validator libray

let Token = process.env.API_TOKEN;

let Auth_Header = {
    Authorization: `Bearer ${Token}`
}


let userJsonSchema = {
  "type": "object",
  "properties": {
    "id": {
      "type": "number"
    },
    "name": {
      "type": "string"
    },
    "email": {
      "type": "string"
    },
    "gender": {
      "type": "string"
    },
    "status": {
      "type": "string"
    }
  },
  "required": [
    "id",
    "name",
    "email",
    "gender",
    "status"
  ]
}

let usersArraySChema = {

  "type": "array",
  "items": userJsonSchema
}





test('verify json schema' , async ({apiHelper})=>{


   let response = await apiHelper.get('/public/v2/users/8748082'  , Auth_Header);
   expect(response.status).toBe(200);
   //schema validation
   const ajv = new Ajv();
   let validate = ajv.compile(userJsonSchema);
   let isSchemaValidated = validate(response.body);

   if(!isSchemaValidated){
    console.log("error " , validate.errors);
    
   }

   expect(isSchemaValidated).toBeTruthy();

})


test('verify json schema of all user Array' , async ({apiHelper})=>{


   let response = await apiHelper.get('/public/v2/users'  , Auth_Header);
   expect(response.status).toBe(200);
   //schema validation
   const ajv = new Ajv();
   let validate = ajv.compile(usersArraySChema);
   let isSchemaValidated = validate(response.body);

   if(!isSchemaValidated){
    console.log("error " , validate.errors);
    
   }

   expect(isSchemaValidated).toBeTruthy();

})