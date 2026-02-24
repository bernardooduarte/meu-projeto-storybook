export const CampoBusca = ({ texto = '', carregando = false }) => {
    return (
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', fontFamily: 'sans-serif' }}>
            <input
                type="text"
                value={texto}
                placeholder="Digite para buscar..."
                readOnly
                style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
            />
            {carregando && <span>⏳ Buscando...</span>}
        </div>
    );
};