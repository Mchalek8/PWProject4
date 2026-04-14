import { Pet, PetStatus } from "../../src/interface/PetCreateAPI.interface"; // adjust path if needed
export async function formatAPIRequest(template: string, values: any[]): Promise<string> {
    return template.replace(/{(\d+)}/g, (match, p1) => {
        const index = parseInt(p1, 10);
        return index < values.length ? String(values[index]) : match;
    });
}

export async function getPOSTAPIRequestBody(
  id: number,
  idCategory: number,
  nameCategory: string,
  name: string,
  photoUrls: string[],
  idTags: number,
  nameTags: string,
  status: PetStatus
): Promise<Pet> {
  const apiRequest: Pet = {
    id: id,
    category: {
      id: idCategory,
      name: nameCategory,
    },
    name: name,
    photoUrls: photoUrls,
    tags: [
      {
        id: idTags,
        name: nameTags,
      },
    ],
    status: status,
  };

  return apiRequest;
}