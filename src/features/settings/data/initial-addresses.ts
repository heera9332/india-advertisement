import type { BillingAddress, ShippingAddress, UserProfileData } from "../types/address"
import { getCountryByCode } from "./countries"

export const INITIAL_USER_PROFILE: UserProfileData = {
  username: "heera",
  displayName: "Heera Singh",
  fullName: "Heera Singh",
  email: "heera9331@gmail.com",
  phone: "+91 98260 41200",
  bio: "Managing verified business listings and local advertising across India Advertisement.",
  avatarUrl: "/avatars/01.png",
}

export const INITIAL_BILLING_ADDRESS: BillingAddress = {
  firstName: "Heera",
  lastName: "Singh",
  company: "India Advertisement Network",
  country: "IN",
  address1: "Civil Lines, Main Market Road",
  address2: "Near District Collectorate",
  city: "Sagar",
  state: "Madhya Pradesh",
  postcode: "470001",
  phone: "+91 98260 41200",
  email: "billing@indiaadvertisement.in",
  vatId: "23AAAAA0000A1Z5",
}

export const INITIAL_SHIPPING_ADDRESS: ShippingAddress = {
  sameAsBilling: false,
  firstName: "Heera",
  lastName: "Singh",
  company: "India Advertisement Network",
  country: "IN",
  address1: "MP Nagar Zone II, Plot 42",
  address2: "2nd Floor, Operations Desk",
  city: "Bhopal",
  state: "Madhya Pradesh",
  postcode: "462011",
  notes: "Deliver during business hours (10 AM - 6 PM IST).",
}

export interface FormattableAddress {
  firstName: string
  lastName: string
  company?: string
  country: string
  address1: string
  address2?: string
  city: string
  state: string
  postcode: string
  phone?: string
  email?: string
  notes?: string
}

export function formatAddress(
  address: FormattableAddress,
  type: "billing" | "shipping" = "billing"
): string {
  const parts: string[] = []

  const fullName = `${address.firstName} ${address.lastName}`.trim()
  if (fullName) parts.push(fullName)

  if (address.company) parts.push(address.company)

  if (address.address1) parts.push(address.address1)
  if (address.address2) parts.push(address.address2)

  const cityStateZip = [
    address.city,
    address.state,
    address.postcode,
  ]
    .filter(Boolean)
    .join(", ")

  if (cityStateZip) parts.push(cityStateZip)

  const countryName = getCountryByCode(address.country)?.name || address.country
  if (countryName) parts.push(countryName)

  if (type === "billing" && "phone" in address && address.phone) {
    parts.push(`Phone: ${address.phone}`)
  }

  if (type === "billing" && "email" in address && address.email) {
    parts.push(`Email: ${address.email}`)
  }

  if (type === "shipping" && "notes" in address && address.notes) {
    parts.push(`Delivery notes: ${address.notes}`)
  }

  return parts.join("\n")
}
