import { faker } from '@faker-js/faker';

type PetCategory =
  | 'dog'
  | 'cat'
  | 'bird'
  | 'fish'
  | 'horse'
  | 'rabbit'
  | 'rodent'
  | 'snake'
  | 'insect'
  | 'bear'
  | 'lion'
  | 'cetacean'
  | 'cow'
  | 'crocodilia';

type Pet = {
  category: PetCategory;
  type: string;
};

export class PetFactory {
  private static petTypeMap: Record<PetCategory, () => string> = {
    dog: faker.animal.dog,
    cat: faker.animal.cat,
    bird: faker.animal.bird,
    fish: faker.animal.fish,
    horse: faker.animal.horse,
    rabbit: faker.animal.rabbit,
    rodent: faker.animal.rodent,
    snake: faker.animal.snake,
    insect: faker.animal.insect,
    bear: faker.animal.bear,
    lion: faker.animal.lion,
    cetacean: faker.animal.cetacean,
    cow: faker.animal.cow,
    crocodilia: faker.animal.crocodilia,
  };

  private static isPetCategory(value: string): value is PetCategory {
    return value in this.petTypeMap;
  }

  static create(): Pet {
    const rawCategory = faker.animal.type();

    const category: PetCategory = this.isPetCategory(rawCategory)
      ? rawCategory
      : 'dog'; // fallback

    const type = this.petTypeMap[category]();

    return {
      category,
      type,
    };
  }
}