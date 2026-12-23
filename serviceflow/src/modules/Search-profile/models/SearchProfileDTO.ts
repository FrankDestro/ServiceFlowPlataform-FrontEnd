export interface SearchProfileDTO {
    id: number;
    modulo: string;
    descricao: string;
    filtros: Record<string, unknown>;
    padrao: boolean;
}

export interface SearchProfileRequestDTO {
    descricao: string;
    filtros: Record<string, unknown>;
    padrao: boolean;
}