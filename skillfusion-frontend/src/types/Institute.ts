export interface Institute {
  id: number;
  name: string;
  description: string;
  address: string;
  city: string;
  state: string;
  location: string;
  phone: string;
  email: string;
  website: string;
  logoUrl: string;
  coverImageUrl: string;
  active: boolean;
  images: InstituteImage[];
}

export interface InstituteImage {
  id: number;
  imageUrl: string;
}
