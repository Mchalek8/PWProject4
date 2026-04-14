// PUT request does not work with this testing API server 
//
//
// import { test, expect } from "../src/fixtures/fixtures";
// import { getPOSTAPIRequestBody } from "../src/utils/APIHelper";
// import { PetStatus } from "../src/interface/PetCreateAPI.interface";
// import { PetFactory } from "../src/utils/PetFactory";
// import { faker } from "@faker-js/faker";
// import tokenAPIRequest from "../test-data/api_requests/Token_API_Request.json";
// import putAPIRequest from "../test-data/api_requests/PUT_API_Request.json";

// test.use({
//     baseURL: process.env.BASE_API_URL,
// })

// test("PUT API Request using playwright and typescript", async ({ request }) => {

//     // Request Body values
//     const idCategory = faker.number.int({ min: 101, max: 9999 });
//     const PET = PetFactory.create();
//     const petCategory = PET.category;
//     const petType = PET.type;    
//     const petName = faker.animal.petName();
//     const idTags = faker.number.int({ min: 101, max: 9999 });
//     const string = ["string"];

//     // Random selection from an array
//     function getRandomItem<T>(array: T[]): T {
//     return array[Math.floor(Math.random() * array.length)];
//     }
//     const statuses: PetStatus[] = ["available", "pending", "sold"];
//     const randomPetStatus = getRandomItem(statuses);

//     // Create POST API Request body
//     const postAPIRequest = await getPOSTAPIRequestBody(0, idCategory, petCategory, petName, string, idTags, petType, randomPetStatus);

//     // Create POST API Request`
//     const postAPIResponse =await request.post(`/v2/pet`, { data: postAPIRequest });

//     // Print POST API Response
//     const jsonPOSTAPIResponse =await postAPIResponse.json();
//     console.log('POST API Response:'+JSON.stringify(jsonPOSTAPIResponse, null, 2));

//     // Validate POST API Response
//     expect(postAPIResponse.status()).toBe(200);
//     expect(postAPIResponse.statusText()).toBe('OK');
//     //console.log('POST API Response Headers:'+JSON.stringify(postAPIResponse.headers()['content-type'], null, 2));
//     expect(postAPIResponse.headers()['content-type']).toContain('application/json');

//     // Validate property/key names
//     expect(jsonPOSTAPIResponse).toHaveProperty('id');
//     expect(jsonPOSTAPIResponse).toHaveProperty('category');
//     expect(jsonPOSTAPIResponse.category).toHaveProperty('id');
//     expect(jsonPOSTAPIResponse.category).toHaveProperty('name');
//     expect(jsonPOSTAPIResponse).toHaveProperty('name');
//     expect(jsonPOSTAPIResponse).toHaveProperty('photoUrls');
//     expect(jsonPOSTAPIResponse).toHaveProperty('tags');
//     expect(jsonPOSTAPIResponse.tags[0]).toHaveProperty('id');
//     expect(jsonPOSTAPIResponse.tags[0]).toHaveProperty('name');
//     expect(jsonPOSTAPIResponse).toHaveProperty('status');

//     // Validate API response body
//     console.log(jsonPOSTAPIResponse.id);
//     expect(jsonPOSTAPIResponse.id).toBeGreaterThan(0);
//     expect(jsonPOSTAPIResponse.category.id).toBe(idCategory);
//     expect(jsonPOSTAPIResponse.category.name).toBe(petCategory);
//     expect(jsonPOSTAPIResponse.name).toBe(petName);
//     expect(jsonPOSTAPIResponse.photoUrls[0]).toBe('string');
//     expect(jsonPOSTAPIResponse.tags[0].id).toBe(idTags);
//     expect(jsonPOSTAPIResponse.tags[0].name).toBe(petType);
//     expect(jsonPOSTAPIResponse.status).toBe(randomPetStatus);

//     // GET API Request
//     const getAPIResponse =await request.get(`/v2/pet/${jsonPOSTAPIResponse.id}`);
//     //console.log(getAPIResponse);

//     // GET API Response
//     const jsonGETAPIResponse =await getAPIResponse.json();
//     console.log('GET API Response:'+JSON.stringify(jsonGETAPIResponse, null, 2));

//     // Validation GET API Response
//     expect(getAPIResponse.status()).toBe(404);
//     expect(getAPIResponse.statusText()).toBe('Not Found');
//     expect(getAPIResponse.headers()['content-type']).toContain('application/json');

//     // Generate Token
//     // This part is only for ilustration we do not need token in aur PUT request !!!
//     const tokenAPIResponse = await request.post(`/v2/user/createWithArray`, { data: tokenAPIRequest });
//     expect(tokenAPIResponse.status()).toBe(200);
//     expect(tokenAPIResponse.statusText()).toBe('OK');
//     const tokenAPIJSONResponse = await tokenAPIResponse.json();
//     const token = tokenAPIJSONResponse.token;
//     console.log('Token: ' + token);

//     // Create PUT API Request body
//     const putAPIResponse = await request.put(`/v2/pet/${getAPIResponse}`, {
//         headers: {
//             "Content-Type": "application/json",
//             "Cookie": `token=${token}`
//         },
//         data: putAPIRequest,
//     });

// })