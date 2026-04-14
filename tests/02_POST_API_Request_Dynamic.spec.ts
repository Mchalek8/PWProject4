import { test, expect } from "../src/fixtures/fixtures";
import { formatAPIRequest } from "../src/utils/APIHelper";
import { PetFactory } from "../src/utils/PetFactory";
import path from 'path';
import fs from 'fs';
import { faker } from "@faker-js/faker";

test.use({
    baseURL: process.env.BASE_API_URL,
})

test("POST API Request using dynamic file", async ({ request }) => {
    // Reading JSON template file
    const filePath = path.join(__dirname,'../test-data/api_requests/POST_API_DynamicRequest.json');
    const jsonTemplate = fs.readFileSync(filePath, 'utf-8');

    // Create values array
    const values = ['Dog', 'Rex', 'jack russel', 'available'];

    // Updating POST API Request body
    const postAPIRequest = await formatAPIRequest(jsonTemplate, values);

    // Create POST API Request`
    const postAPIResponse =await request.post(`/v2/pet`, { data: JSON.parse(postAPIRequest) });

    // Print POST API Response
    const jsonPOSTAPIResponse =await postAPIResponse.json();
    console.log('POST API Response:'+JSON.stringify(jsonPOSTAPIResponse, null, 2));

    // Validate POST API Response
    expect(postAPIResponse.status()).toBe(200);
    expect(postAPIResponse.statusText()).toBe('OK');
    // Validate headers of POST API Response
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
    // Print some values
    console.log("Test ID: "+jsonPOSTAPIResponse.id);
    console.log("Test Category Name: "+jsonPOSTAPIResponse.category.name);
    console.log("Test Name: "+jsonPOSTAPIResponse.name);
    console.log("Test Pet Type: "+jsonPOSTAPIResponse.tags[0].name);
    console.log("Test Status: "+jsonPOSTAPIResponse.status);
    expect(jsonPOSTAPIResponse.id).toBeGreaterThan(0);
    expect(jsonPOSTAPIResponse.category.id).toBe(0);
    expect(jsonPOSTAPIResponse.category.name).toBe(values[0]);
    expect(jsonPOSTAPIResponse.name).toBe(values[1]);
    expect(jsonPOSTAPIResponse.photoUrls[0]).toBe('string');
    expect(jsonPOSTAPIResponse.tags[0].id).toBe(0);
    expect(jsonPOSTAPIResponse.tags[0].name).toBe(values[2]);
    expect(jsonPOSTAPIResponse.status).toBe(values[3]);
})

test("POST API Request using dynamic file with faker", async ({ request }) => {
    // Reading JSON template file
    const filePath = path.join(__dirname,'../test-data/api_requests/POST_API_DynamicRequest.json');
    const jsonTemplate = fs.readFileSync(filePath, 'utf-8');

    // Generate random values
    const petName = faker.animal.petName();
    const PET = PetFactory.create();
    const petCategory = PET.category;
    const petType = PET.type;

    const petStatus = ["available", "pending", "sold"];
    const randomPetStatus = petStatus[Math.floor(Math.random() * petStatus.length)];

    // Create values array
    const values = [petCategory, petName, petType, randomPetStatus];

    // Updating POST API Request body
    const postAPIRequest = await formatAPIRequest(jsonTemplate, values);

    // Create POST API Request
    const postAPIResponse =await request.post(`/v2/pet`, { data: JSON.parse(postAPIRequest) });  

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
    // Print some values
    console.log("Test ID: "+jsonPOSTAPIResponse.id);
    console.log("Test Category Name: "+jsonPOSTAPIResponse.category.name);
    console.log("Test Name: "+jsonPOSTAPIResponse.name);
    console.log("Test Pet Type: "+jsonPOSTAPIResponse.tags[0].name);
    console.log("Test Status: "+jsonPOSTAPIResponse.status);
    expect(jsonPOSTAPIResponse.id).toBeGreaterThan(0);
    expect(jsonPOSTAPIResponse.category.id).toBe(0);
    expect(jsonPOSTAPIResponse.category.name).toBe(petCategory);
    expect(jsonPOSTAPIResponse.name).toBe(petName);
    expect(jsonPOSTAPIResponse.photoUrls[0]).toBe('string');
    expect(jsonPOSTAPIResponse.tags[0].id).toBe(0);
    expect(jsonPOSTAPIResponse.tags[0].name).toBe(petType);
    expect(jsonPOSTAPIResponse.status).toBe(randomPetStatus);
})