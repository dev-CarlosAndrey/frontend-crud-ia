import { useEffect, useState } from "react";
import { foodService } from "./services/api";
import type { FoodData } from "./types/food";
import { Card } from "./components/Card";
import { FoodModal } from "./components/FoodModal";
import { ConfirmModal } from "./components/ConfirmModal";

function App() {
  // --- ESTADOS ---
  const [foods, setFoods] = useState<FoodData[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  
  // Estados do Modal de Cadastro/Edição
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentFood, setCurrentFood] = useState<FoodData | null>(null);
  
  // Estados do Modal de Confirmação de Exclusão
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [idToDelete, setIdToDelete] = useState<number | null>(null);

  // --- EFEITOS E CARREGAMENTO ---
  useEffect(() => {
    loadFoods();
  }, []);

  const loadFoods = async () => {
    try {
      const response = await foodService.getAll();
      setFoods(response.data);
    } catch (error) {
      console.error("Erro ao buscar dados do cardápio:", error);
    }
  };

  // --- LÓGICA DE FILTRO (BUSCA) ---
  const filteredFoods = foods.filter((food) =>
    food.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // --- FUNÇÕES DE AÇÃO ---
  const handleSave = async (data: FoodData) => {
    try {
      if (data.id) {
        await foodService.update(data.id, data);
      } else {
        await foodService.create(data);
      }
      
      // Se chegou aqui, deu certo
      await loadFoods();
      setIsModalOpen(false);
      setCurrentFood(null);
      
    } catch (error: any) {
      // TRATAMENTO DE ERROS DO BACKEND
      console.error("Erro ao salvar:", error);
      
      if (error.response?.status === 400) {
        // Erro retornado pelo @Valid do Java
        alert("Erro de validação: Verifique se todos os campos estão preenchidos corretamente no servidor.");
      } else if (error.response?.status === 500) {
        alert("Erro interno no servidor Java.");
      } else {
        alert("Não foi possível conectar ao servidor. Verifique se o backend está rodando.");
      }
    }
  };

  const handleEdit = (food: FoodData) => {
    setCurrentFood(food);
    setIsModalOpen(true);
  };

  const handleDeleteClick = (id: number | undefined) => {
    if (id) {
      setIdToDelete(id);
      setIsConfirmOpen(true);
    }
  };

  const handleConfirmDelete = async () => {
    if (idToDelete) {
      try {
        await foodService.delete(idToDelete);
        setIsConfirmOpen(false);
        setIdToDelete(null);
        await loadFoods();
      } catch (error: any) {
        console.error("Erro ao deletar:", error);
        
        if (error.response?.status === 404) {
          alert("Este item não foi encontrado no banco de dados.");
        } else {
          alert("Erro ao excluir o item. Tente novamente mais tarde.");
        }
      }
    }
  };

  return (
    <div className="flex-1 w-full p-8 min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      {/* HEADER COM BUSCA E BOTÃO NOVO */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 border-b border-gray-200 dark:border-gray-700 pb-6 gap-4">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
            Cardápio do Restaurante
          </h1>
          <p className="text-gray-500 mt-2 dark:text-gray-400">Gerencie seus itens em tempo real</p>
        </div>

        <div className="flex flex-col sm:flex-row w-full md:w-auto gap-4">
          {/* Campo de Busca */}
          <div className="relative w-full sm:w-64">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </span>
            <input
              type="text"
              placeholder="Buscar prato..."
              className="w-full pl-10 pr-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-purple-500 outline-none text-gray-700 dark:text-white transition-all shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <button
            onClick={() => {
              setCurrentFood(null);
              setIsModalOpen(true);
            }}
            className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-xl shadow-lg transition-all transform hover:scale-105 active:scale-95 whitespace-nowrap"
          >
            + Novo Item
          </button>
        </div>
      </header>

      {/* CONTEÚDO PRINCIPAL */}
      {filteredFoods.length === 0 ? (
        <div className="text-center py-20 bg-white dark:bg-gray-800/30 rounded-3xl border-2 border-dashed border-gray-200 dark:border-gray-700">
          <p className="text-xl text-gray-500 dark:text-gray-400">
            {searchTerm 
              ? `Nenhum resultado encontrado para "${searchTerm}"` 
              : "Seu cardápio está vazio."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredFoods.map((food) => (
            <Card
              key={food.id}
              food={food}
              onEdit={() => handleEdit(food)}
              onDelete={() => handleDeleteClick(food.id)}
            />
          ))}
        </div>
      )}

      {/* MODAIS */}
      <FoodModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setCurrentFood(null);
        }}
        onSave={handleSave}
        editingFood={currentFood}
      />

      <ConfirmModal 
        isOpen={isConfirmOpen}
        onClose={() => {
          setIsConfirmOpen(false);
          setIdToDelete(null);
        }}
        onConfirm={handleConfirmDelete}
        title="Excluir Prato"
        message="Tem certeza que deseja remover este item? Esta ação não pode ser desfeita no banco de dados."
      />
    </div>
  );
}

export default App;