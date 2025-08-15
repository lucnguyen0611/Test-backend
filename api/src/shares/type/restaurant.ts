interface RestaurantBaseI {
  user_id: number;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  distance_km: number;
}

export interface RestaurantI extends RestaurantBaseI {
  id: number;
}

// create or update
export interface RestaurantReqI extends RestaurantBaseI {}

// response
export interface RestaurantResI extends RestaurantI {}