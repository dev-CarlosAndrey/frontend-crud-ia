import axios from 'axios';
import type { FoodData } from '../types/food';

const api = axios.create({
    baseURL: 'http://localhost:8080/api/food'
});

export const foodService = {
    getAll: () => api.get<FoodData[]>(''),
    create: (data: FoodData) => api.post<FoodData>('', data),
    update: (id: number, data: FoodData) => api.put<FoodData>(`/${id}`, data),
    delete: (id: number) => api.delete(`/${id}`)
};