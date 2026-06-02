export interface Pet {
  id: number;
  name: string;
  bio: string;
}

export interface PetProfile extends Pet {
  imageUrl: string;
}

export interface DogApiResponse {
  message: string;
  status: string;
}
