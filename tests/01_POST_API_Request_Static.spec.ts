//import { request } from "node:http";
import { test, expect } from "../src/fixtures/fixtures";
import postAPIRequest from "../test-data/api_requests/POST_API_Request.json";
import { Pet, PetStatus } from "../src/interface/PetCreateAPI.interface";

test.use({
    baseURL: process.env.BASE_API_URL,
})

test("POST API Request using static file", async ({ request }) => {

    // Read values from json file POST_API_Request as a refference
    const PetValues: Pet = {
        ...postAPIRequest,
        status: postAPIRequest.status as PetStatus,
    };

    // Create POST API Request
    const postAPIResponse =await request.post(`/v2/pet`, { data: postAPIRequest });

    // Print POST API Response
    const jsonPOSTAPIResponse =await postAPIResponse.json();
    console.log('POST API Response:'+JSON.stringify(jsonPOSTAPIResponse, null, 2));

    // Validate POST API Response
    expect(postAPIResponse.status()).toBe(200);
    expect(postAPIResponse.statusText()).toBe('OK');
    console.log('POST API Response Headers:'+JSON.stringify(postAPIResponse.headers()['content-type'], null, 2));
    expect(postAPIResponse.headers()['content-type']).toContain('application/json');

    // Validate property/key names
    expect(jsonPOSTAPIResponse).toHaveProperty('id');
    expect(jsonPOSTAPIResponse).toHaveProperty('category');
    expect(jsonPOSTAPIResponse.category).toHaveProperty('id');
    expect(jsonPOSTAPIResponse.category).toHaveProperty('name');
    expect(jsonPOSTAPIResponse).toHaveProperty('name');
    expect(jsonPOSTAPIResponse).toHaveProperty('photoUrls');
    expect(jsonPOSTAPIResponse).toHaveProperty('tags');
    expect(jsonPOSTAPIResponse.tags[0]).toHaveProperty('id');
    expect(jsonPOSTAPIResponse.tags[0]).toHaveProperty('name');
    expect(jsonPOSTAPIResponse).toHaveProperty('status');

    // Validate API response body
    console.log("Test ID: "+jsonPOSTAPIResponse.id);
    console.log("Test Category Name: "+jsonPOSTAPIResponse.category.name);
    console.log("Test Name: "+jsonPOSTAPIResponse.name);
    console.log("Test Pet Type: "+jsonPOSTAPIResponse.tags[0].name);
    console.log("Test Status: "+jsonPOSTAPIResponse.status);
    expect(jsonPOSTAPIResponse.id).toBeGreaterThan(0);
    expect(jsonPOSTAPIResponse.category.id).toBe(0);
    expect(jsonPOSTAPIResponse.category.name).toBe(PetValues.category.name);
    expect(jsonPOSTAPIResponse.name).toBe(PetValues.name);
    expect(jsonPOSTAPIResponse.photoUrls[0]).toBe('string');
    expect(jsonPOSTAPIResponse.tags[0].id).toBe(0);
    expect(jsonPOSTAPIResponse.tags[0].name).toBe(PetValues.tags[0].name);
    expect(jsonPOSTAPIResponse.status).toBe('available');
})