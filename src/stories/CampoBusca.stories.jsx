import { CampoBusca } from './CampoBusca';

export default {
    title: 'Campo/Busca',
    component: CampoBusca,
};

export const Vazio = {
    args: {
        texto: '',
        carregando: false
    }
};

export const Digitando = {
    args: {
        texto: '...',
        carregando: false
    }
};

export const Buscando = {
    args: {
        texto: 'Buscando...',
        carregando: true
    }
};