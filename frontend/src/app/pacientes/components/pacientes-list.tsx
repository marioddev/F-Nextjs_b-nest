'use client';

import { usePacientes } from '@/hooks/use-pacientes';
import { Plus, User, FileText, Hash } from 'lucide-react';
import { useState } from 'react';

/**
 * Client Component: Lista de Pacientes.
 * Consume el hook usePacientes. La data ya está disponible gracias al prefetching.
 */
export default function PacientesList() {
  const { pacientes, isLoading, isError, crearPaciente, isCreating } = usePacientes();
  const [showForm, setShowForm] = useState(false);

  if (isLoading) return <div className="text-center py-20">Cargando pacientes...</div>;
  if (isError) return <div className="text-center py-20 text-red-500">Error al cargar datos.</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <p className="text-slate-600">Mostrando {pacientes.length} pacientes registrados.</p>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center transition-colors shadow-sm"
        >
          <Plus size={20} className="mr-2" />
          Nuevo Paciente
        </button>
      </div>

      {showForm && (
        <form 
          className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4"
          onSubmit={async (e) => {
            e.preventDefault();
            const formData = new FormData(e.currentTarget);
            try {
              await crearPaciente({
                nombre: formData.get('nombre') as string,
                rut: formData.get('rut') as string,
                edad: parseInt(formData.get('edad') as string),
                historialClinico: formData.get('historial') as string,
              });
              setShowForm(false);
            } catch (err: any) {
              alert(err.message);
            }
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input name="nombre" placeholder="Nombre completo" required className="border p-2 rounded" />
            <input name="rut" placeholder="RUT (ej: 12345678-9)" required className="border p-2 rounded" />
            <input name="edad" type="number" placeholder="Edad" required className="border p-2 rounded" />
            <textarea name="historial" placeholder="Historial clínico inicial" required className="border p-2 rounded col-span-2" />
          </div>
          <button 
            type="submit" 
            disabled={isCreating}
            className="w-full bg-slate-900 text-white py-2 rounded-lg hover:bg-slate-800 disabled:opacity-50"
          >
            {isCreating ? 'Guardando...' : 'Guardar Paciente'}
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pacientes.map((p) => (
          <div key={p.id} className="bg-white p-6 rounded-xl border border-slate-200 hover:border-indigo-300 transition-all shadow-sm group">
            <div className="flex items-center space-x-4 mb-4">
              <div className="bg-indigo-100 p-3 rounded-full text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                <User size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg text-slate-800">{p.nombre}</h3>
                <span className="text-xs font-semibold uppercase text-indigo-500 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-100 italic">
                  Paciente Activo
                </span>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-2 text-sm text-slate-500">
              <div className="flex items-center"><Hash size={14} className="mr-1" /> {p.rut}</div>
              <div className="flex items-center"> {p.edad} años</div>
              <div className="col-span-2 mt-3 pt-3 border-t flex items-start">
                <FileText size={14} className="mr-1 mt-1 flex-shrink-0" />
                <p className="line-clamp-2 italic text-slate-400">"{p.historialClinico}"</p>
              </div>
            </div>
          </div>
        ))}
        {pacientes.length === 0 && !showForm && (
          <div className="col-span-full py-20 text-center text-slate-400 border-2 border-dashed rounded-2xl">
            No hay pacientes registrados aún.
          </div>
        )}
      </div>
    </div>
  );
}
