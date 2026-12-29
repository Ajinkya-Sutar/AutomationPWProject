import type { APIRequestContext, APIResponse } from "@playwright/test";


export class ApiHelper {

    private readonly request: APIRequestContext;
    private readonly base_URL: string;

    constructor(request: APIRequestContext, baseURL: string) {

        this.base_URL = baseURL;
        this.request = request;

    }



    async get(endPoint: string, headers?: Record<string, string>) {

        let response = await this.request.get(`${this.base_URL}${endPoint}`, headers ? { headers } : {});

        return {
            status: response.status(),
            body: await response.json()
        }

    }

    async post(endPoint: string,data:object, headers?: Record<string, string>) {

        let response = await this.request.post(`${this.base_URL}${endPoint}`, 
            headers ? { headers , data } : {},
           
        );

        return {
            status: response.status(),
            body: await response.json()
        }

    }


      async put(endPoint: string,data:object, headers?: Record<string, string>) {

        let response = await this.request.put(`${this.base_URL}${endPoint}`, 
            headers ? { headers , data } : {},
           
        );

        return {
            status: response.status(),
            body: response.json()
        }

    }

        async delete(endPoint: string,headers?: Record<string, string>) {

        let response = await this.request.delete(`${this.base_URL}${endPoint}`, 
            headers ? { headers } : {},
           
        );

        return {
            status: response.status()
           
        }

    }


    





}