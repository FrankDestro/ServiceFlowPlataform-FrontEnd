// SearchProfileSelect.tsx
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import CustomSelect from "../../../../components/form/CustomSelect/CustomSelect";
import Button from "../../../../components/UI/Button/Button";
import "./SearchProfileSelect.css";

type ProfileOption = { id: number; descricao: string; padrao: boolean };

type Props = {
  profiles: ProfileOption[];
  selectedId: number | null;
  onSelect: (id: number | null) => void;
  onViewAll: () => void; // abre o modal com a listagem
  onSaveNew: () => void; // abre o modal de salvar
};

function SearchProfileSelect({ profiles, selectedId, onSelect, onViewAll, onSaveNew }: Props) {
  const options = [
    { value: "", label: "Sem perfil" },
    ...profiles.map(p => ({
      value: String(p.id),
      label: p.padrao ? `★ ${p.descricao}` : p.descricao,
    })),
  ];

  return (
    <div className="spf-bar">
      <span className="spf-label">Perfil</span>
      <CustomSelect
        aria-label="Perfil de busca"
        value={selectedId === null ? "" : String(selectedId)}
        onChange={e => onSelect(e.target.value ? Number(e.target.value) : null)}
        options={options}
        width={260}
      />
      <button type="button" className="spf-link" onClick={onViewAll}>
        Ver todos
      </button>
      <Button text="Salvar os filtros atuais como um perfil" icon={faPlus} background="#E6F1FB" hoverColor="#d3e5f7"
        color="#185FA5" borderRadius="5px" onClick={onSaveNew} />
    </div>
  );
}

export default SearchProfileSelect;