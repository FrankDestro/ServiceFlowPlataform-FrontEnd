import { useState } from "react";
import SearchProfileSelect from "./components/SearchProfileSelect/SearchProfileSelect";
import { useSearchProfilesListing } from "./hooks/userSearchProfile";


type Props = {
  modulo: string;
};

function SearchProfile({ modulo }: Props) {
  const { data: profiles = [] } = useSearchProfilesListing(modulo);
  const [chosenId, setChosenId] = useState<number | null | undefined>(undefined);

  const defaultId = profiles.find(p => p.padrao)?.id ?? null;
  const selectedId = chosenId === undefined ? defaultId : chosenId;

  return (
    <SearchProfileSelect
      profiles={profiles}
      selectedId={selectedId}
      onSelect={setChosenId}
      onViewAll={() => alert("Abrir listagem")}
      onSaveNew={() => alert("Abrir salvar perfil")}
    />
  );
}

export default SearchProfile;