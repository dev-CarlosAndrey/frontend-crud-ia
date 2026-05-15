import { useState, useEffect } from 'react';
import type { FoodData } from '../types/food';

interface Props {
    isOpen: boolean;
    onClose: () => void;
    onSave: (data: FoodData) => void;
    editingFood?: FoodData | null;
}

export function FoodModal({ isOpen, onClose, onSave, editingFood }: Props) {
    const initialState: FoodData = {
        name: '',
        description: '',
        price: 0,
        imageUrl: '' 
    };

    const [formData, setFormData] = useState<FoodData>(initialState);
    const [errors, setErrors] = useState<{ [key: string]: string }>({});

    useEffect(() => {
        if (editingFood) {
            setFormData(editingFood);
        } else {
            setFormData(initialState);
        }
        setErrors({}); 
    }, [editingFood, isOpen]);

    if (!isOpen) return null;

    const validate = () => {
        const newErrors: { [key: string]: string } = {};

        if (!formData.name.trim()) {
            newErrors.name = "O nome do prato é obrigatório.";
        }
        if (!formData.description.trim()) {
            newErrors.description = "A descrição é obrigatória.";
        }
        if (formData.price <= 0) {
            newErrors.price = "O preço deve ser um valor positivo.";
        }
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (validate()) {
            // APLICAÇÃO DA OPÇÃO 1:
            // O ?. verifica se imageUrl existe antes do trim()
            // O || '' garante que, se for undefined, enviamos uma string vazia
            const finalData: FoodData = {
                ...formData,
                imageUrl: formData.imageUrl?.trim() || ''
            };
            
            onSave(finalData);
        }
    };

    const inputClass = (fieldName: string) => `
        w-full px-4 py-2 border rounded-lg outline-none transition-all dark:bg-gray-700 dark:text-white
        ${errors[fieldName] 
            ? "border-red-500 focus:ring-2 focus:ring-red-200 dark:border-red-500" 
            : "border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-purple-500"}
    `;

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-md p-8 shadow-2xl transform transition-all">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                        {editingFood ? 'Editar Prato' : 'Cadastrar Novo Prato'}
                    </h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">✕</button>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Nome */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">Nome do Prato *</label>
                        <input 
                            type="text" 
                            className={inputClass('name')}
                            value={formData.name}
                            onChange={e => {
                                setFormData({...formData, name: e.target.value});
                                if (errors.name) setErrors({...errors, name: ""});
                            }}
                        />
                        {errors.name && <span className="text-xs text-red-500 mt-1">{errors.name}</span>}
                    </div>

                    {/* Preço */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">Preço (R$) *</label>
                        <input 
                            type="number" 
                            step="0.01"
                            className={inputClass('price')}
                            value={formData.price || ''}
                            onChange={e => {
                                setFormData({...formData, price: parseFloat(e.target.value) || 0});
                                if (errors.price) setErrors({...errors, price: ""});
                            }}
                        />
                        {errors.price && <span className="text-xs text-red-500 mt-1">{errors.price}</span>}
                    </div>

                    {/* Descrição */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">Descrição *</label>
                        <textarea 
                            rows={3}
                            className={`${inputClass('description')} resize-none`}
                            value={formData.description}
                            onChange={e => {
                                setFormData({...formData, description: e.target.value});
                                if (errors.description) setErrors({...errors, description: ""});
                            }}
                        />
                        {errors.description && <span className="text-xs text-red-500 mt-1">{errors.description}</span>}
                    </div>

                    {/* Imagem (Campo Opcional) */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                            Link da Imagem <span className="text-xs font-normal text-gray-400">(Opcional)</span>
                        </label>
                        <input 
                            type="text" 
                            placeholder="https://exemplo.com/imagem.jpg"
                            className={inputClass('imageUrl')}
                            value={formData.imageUrl || ''}
                            onChange={e => setFormData({...formData, imageUrl: e.target.value})}
                        />
                    </div>

                    <div className="flex gap-3 mt-6">
                        <button 
                            type="button" 
                            onClick={onClose}
                            className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                        >
                            Cancelar
                        </button>
                        <button 
                            type="submit"
                            className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-bold transition-transform active:scale-95 shadow-md"
                        >
                            Confirmar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}