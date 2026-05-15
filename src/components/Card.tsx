import type { FoodData } from "../types/food";

interface Props {
    food: FoodData;
    onEdit: () => void;
    onDelete: () => void;
}

export function Card({ food, onEdit, onDelete }: Props) {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all border border-gray-100 dark:border-gray-700 relative group">
            <img 
                src={food.imageUrl} 
                alt={food.name} 
                className="w-full h-48 object-cover" 
            />
            
            {/* Botão de Excluir posicionado no topo da imagem (aparece no hover) */}
            <button 
                onClick={onDelete}
                className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                title="Excluir item"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
            </button>

            <div className="p-5">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white">{food.name}</h3>
                <p className="text-gray-500 text-sm mt-2 line-clamp-2">{food.description}</p>
                <div className="flex justify-between items-center mt-5">
                    <span className="text-purple-600 font-bold text-xl">R$ {food.price.toFixed(2)}</span>
                    <button 
                        onClick={onEdit}
                        className="text-sm bg-gray-100 dark:bg-gray-700 px-4 py-2 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900 transition-colors font-medium"
                    >
                        Editar
                    </button>
                </div>
            </div>
        </div>
    );
}