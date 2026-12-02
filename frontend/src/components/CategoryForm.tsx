import {useState} from 'react';
import type {Categoria} from '../types.ts';
import { fetchApi } from '../api.ts';

const COLORES = ['#EF4444', '#F97316', '#EAB308', '#22C55E', '#14B8A6', '#3B82F6', '#8B5CF6', '#EC4899']
const ICONOS = ['utensils', 'home', 'shopping-cart', 'car', 'heart', 'gamepad', 'briefcase', 'gift']

interface CategoryFormProps{
    categoria?: Categoria | null
    onSaved: () => void
    onCancel?: () => void
}

export function CategoryForm({categoria, onSaved, onCancel}: CategoryFormProps) {
    const [name, setName] = useState(categoria?.name ?? '')
    const [color, setColor] = useState(categoria?.color ?? COLORES[0])
    const [icon, setIcon] = useState(categoria?.icon ?? ICONOS[0])
    const [error, setError] = useState('')

    async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
        e.preventDefault();
        setError('');

        try {
            await fetchApi(categoria ? `/categories/${categoria.id}` : '/categories', {
                method: categoria ? 'PUT' : 'POST',
                body: JSON.stringify({ name, color, icon })
        })
            setName('')
            setColor(COLORES[0])
            setIcon(ICONOS[0])
            onSaved()
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error')
        }
    }

    return (
        <form className="form card" onSubmit={handleSubmit}>
            <h3>{categoria ? 'Editar categoría' : 'Crear categoría'}</h3>

            <label className="field">
            <span>Nombre</span>
            <input
                required
                placeholder="Nombre de la categoría"
                value={name}
                onChange={e => setName(e.target.value)}
            />
            </label>

            <div className="form-row">
            <label className="field">
                <span>Color</span>
                <select required value={color} onChange={e => setColor(e.target.value)}>
                {COLORES.map(color => (
                    <option key={color} value={color}>{color}</option>
                ))}
                </select>
            </label>

            <label className="field">
                <span>Icono</span>
                <select value={icon} onChange={e => setIcon(e.target.value)}>
                {ICONOS.map(icon => (
                    <option key={icon} value={icon}>{icon}</option>
                ))}
                </select>
            </label>
            </div>

            {error && <p className="bad">{error}</p>}

            <div className="form-actions">
            <button type="submit">
                {categoria ? 'Guardar cambios' : 'Crear categoría'}
            </button>
            {categoria && onCancel && (
                <button type="button" className="btn-secondary" onClick={onCancel}>
                Cancelar
                </button>
            )}
            </div>
        </form>
        )
}