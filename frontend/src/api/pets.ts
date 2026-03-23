import type { CreatePetApiDto, CreatePetDto, Pet, PetApiResponse } from '../types/pet'
import { apiFetch } from './client'

export type CreatePetResponse = {
  id: number
  delete_token: string
}

function mapGender(gender?: string): 'male' | 'female' | undefined {
  if (!gender) return undefined
  const v = gender.toLowerCase()
  if (v === 'male' || v === 'm') return 'male'
  if (v === 'female' || v === 'f') return 'female'
  if (gender === 'Male') return 'male'
  if (gender === 'Female') return 'female'
  return undefined
}

function mapPet(p: PetApiResponse): Pet {
  return {
    id: p.id,
    photoUrl: p.image_url,
    inChargeId: 0,
    description: p.description || '',
    status: 'wandering',
    createdAt: p.created_at,
    name: p.name,
    breed: p.breed,
    age: typeof p.age === 'number' ? `${p.age}year` : undefined,
    gender: mapGender(p.gender),
  }
}

export async function listPets(): Promise<Pet[]> {
  const res = await apiFetch<PetApiResponse[]>('/api/v1/pets/')
  return res.map(mapPet)
}

export async function getPet(id: number): Promise<Pet> {
  const res = await apiFetch<PetApiResponse>(`/api/v1/pets/${id}`)
  return mapPet(res)
}

export async function createPet(dto: CreatePetDto): Promise<CreatePetResponse> {
  const ageNumber = dto.age ? Number(String(dto.age).match(/^\d+/)?.[0]) : undefined
  const apiDto: CreatePetApiDto = {
    contact: 'N/A',
    image_url: dto.photoUrl,
    name: dto.name,
    breed: dto.breed,
    age: Number.isFinite(ageNumber as number) ? ageNumber : undefined,
    gender: dto.gender ? (dto.gender === 'male' ? 'Male' : 'Female') : undefined,
    description: dto.description,
  }

  return apiFetch<CreatePetResponse>('/api/v1/pets/', {
    method: 'POST',
    body: JSON.stringify(apiDto),
  })
}
