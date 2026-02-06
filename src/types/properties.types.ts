export interface CreatePropertyDTO {
  title: string;
  type: string;
  price: number;
  description?: string;
  configuration: object;
  faq: object;
  city: string;
  locality: string;
  state: string;
  latitude: number;
  longitude: number;
  amenities: string[];
  isPremium: boolean;
  sellerId: number; // ID of the user creating the property
  createdBy: number; // ID of the user creating the property
  createdAt: Date;
  updatedAt: Date;
  updatedBy: number; // ID of the user updating the property
  isNew: boolean; // Indicates if the property is new or not
}
