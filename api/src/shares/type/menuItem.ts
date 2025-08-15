interface MenuItemBaseI {
    restaurant_id: number;
    name: string;
    description: string;
    price: number;
    image_url: string;
}

export interface MenuItemI extends MenuItemBaseI {
    id: number;
}

// create or update
export interface MenuItemReqI extends MenuItemBaseI {}

// response
export interface MenuItemResI extends MenuItemI {}