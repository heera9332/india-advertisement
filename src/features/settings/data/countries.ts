import { INDIA_COUNTRY, getDistrictsForIndiaState } from "@/data/india-locations"
import type { CountryOption, StateOption } from "../types/address"

export const COUNTRIES: CountryOption[] = [INDIA_COUNTRY]

export function getCountryByCode(code: string): CountryOption | undefined {
  return COUNTRIES.find((c) => c.code.toLowerCase() === code.toLowerCase())
}

export function getStatesForCountry(countryCode: string): StateOption[] {
  const country = getCountryByCode(countryCode)
  return country?.states ?? []
}

export function getCitiesForState(countryCode: string, stateNameOrCode: string): string[] {
  if (countryCode.toUpperCase() === INDIA_COUNTRY.code) {
    return getDistrictsForIndiaState(stateNameOrCode)
  }
  const states = getStatesForCountry(countryCode)
  const normalized = stateNameOrCode.trim().toLowerCase()
  const match = states.find(
    (s) => s.name.toLowerCase() === normalized || s.code.toLowerCase() === normalized
  )
  return match?.cities ?? []
}
