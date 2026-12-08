export interface Company {
  name: string
  title: string
  department: string
}

export interface Address {
  city: string
  country: string
}

export interface User {
  id: number
  firstName: string
  lastName: string
  email: string
  age: number
  gender: string
  phone: string
  image: string
  company: Company
  address: Address
}

export interface UsersResponse {
  users: User[]
  total: number
  skip: number
  limit: number
}

export type SortKey = 'name' | 'email' | 'age'
export type SortDir = 'asc' | 'desc'
