import axios, { type AxiosResponse, AxiosError } from 'axios';
import type { ApiUserForm } from './userSchema';

export interface Data {
  id?: string;
  name: string;
  email: string;
  role: 'Admin' | 'User' | 'Moderator';
}




// Create an instance of axios with base URL
const api = axios.create({
  baseURL: 'https://mpc57fa1f3beb4b604f9.free.beeceptor.com', // Replace with your API base URL
});

// Function to fetch data from the API
export const fetchData = async (): Promise<Data[]> => {
  try {
    const response: AxiosResponse<Data[]> = await api.get('/data'); // Replace with your endpoint
    console.log(response.data)
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      // Handle known Axios error
      console.error('API request failed:', error.message);
      throw error;
    } else {
      // Handle unexpected errors
      console.error('Unexpected error:', error);
      throw new Error('Something went wrong');
    }
  }
};

export const createData = async (newData: ApiUserForm) => {
  try {
    const response = await api.post('/data', newData);
    return response.data; // Return the response data (e.g., new user with ID)
  } catch (error) {
    console.error('Error posting data:', error);
    throw new Error('Failed to create user.');
  }
};

// New POST request
// export const createUser = async (newUser: Omit<Data, 'id'>): Promise<Data> => {
//   const response = await api.post<Data>('/Data', newUser);
//   return response.data;
// };
