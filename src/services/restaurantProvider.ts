import { MOCK_RESTAURANTS } from '../data/mockData';
import type { Restaurant } from '../types/squad';

/**
 * Provider interface for restaurant and menu discovery.
 * Designed as an adapter boundary so a future Swiggy MCP server
 * can replace MockRestaurantProvider without changing UI components.
 */
export interface IRestaurantProvider {
  readonly providerName: string;
  readonly isLiveMcp: boolean;
  getRestaurants(): Promise<Restaurant[]>;
  getRestaurantById(id: string): Promise<Restaurant | undefined>;
}

class MockRestaurantProvider implements IRestaurantProvider {
  readonly providerName = 'SquadCart Local Mock Provider';
  readonly isLiveMcp = false;

  async getRestaurants(): Promise<Restaurant[]> {
    return MOCK_RESTAURANTS;
  }

  async getRestaurantById(id: string): Promise<Restaurant | undefined> {
    return MOCK_RESTAURANTS.find((r) => r.id === id);
  }
}

export const restaurantProvider: IRestaurantProvider = new MockRestaurantProvider();
