import { useQuery } from "@tanstack/react-query";
import * as searchProfileService from "../services/search-profile-service";
import type { SearchProfileDTO } from "../models/SearchProfileDTO";

export default function useSearchProfile(module: string | null) {
    return useQuery<SearchProfileDTO | null>({
        queryKey: ["search-profile", module],
        queryFn: async () => {
            const res = await searchProfileService.getDefaultProfile(module!);
            return res.status === 204 ? null : res.data;
        },
        enabled: !!module,
    });
}

export function useSearchProfilesListing(modulo: string) {
  return useQuery<SearchProfileDTO[]>({
    queryKey: ["search-profiles", modulo],
    queryFn: async () => {
      const res = await searchProfileService.getSearchProfiles(modulo);
      return res.data;
    },
  });
}