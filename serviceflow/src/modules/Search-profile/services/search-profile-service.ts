import type { AxiosPromise, AxiosRequestConfig } from "axios";
import { requestBackendConfig } from "../../../utils/api/api-service.ts";
import type { SearchProfileDTO } from "../models/SearchProfileDTO.ts";

export function getDefaultProfile(module : string): AxiosPromise<SearchProfileDTO> {
     const config: AxiosRequestConfig = {
        method: "GET",
        url: `/search-profiles/${module}/default`,
    };
    return requestBackendConfig(config);
}

export function getSearchProfiles(modulo: string): AxiosPromise<SearchProfileDTO[]> {
  const config: AxiosRequestConfig = {
    method: "GET",
    url: `/search-profiles/${modulo}`,
  };
  return requestBackendConfig(config);
}