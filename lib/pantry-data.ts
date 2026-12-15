export type PantryItem = {
  id: string
  name: string
  quantity: string
  category: string
  expiresInDays: number
  location: string
  donor: string
  description: string
  image: string
  claimCode: string
}

export type PantryRole = 'neighbor' | 'ngo' | 'partner'

export type ListingDraft = Pick<PantryItem, 'name' | 'quantity' | 'category' | 'description'> & {
  pickupWindow: string
  location: string
}

export interface PantryService {
  listAvailable(): Promise<PantryItem[]>
  listInventory(): Promise<PantryItem[]>
  claimListing(listingId: string, claimCode: string): Promise<{ success: boolean; message: string }>
  createListing(draft: ListingDraft): Promise<{ success: boolean; listing?: PantryItem; message: string }>
}

export const previewItems: PantryItem[] = [
  { id: '1', name: 'Garden tomatoes', quantity: '2 kg', category: 'Produce', expiresInDays: 1, location: 'Mission District · 0.4 mi', donor: 'Maya R.', description: 'Ripe heirloom tomatoes from our community garden harvest.', image: 'tomatoes', claimCode: 'GL-4829' },
  { id: '2', name: 'Sourdough loaves', quantity: '3 loaves', category: 'Bakery', expiresInDays: 0, location: 'Castro · 0.8 mi', donor: 'June Bakery', description: 'Freshly baked this morning, best shared today.', image: 'bread', claimCode: 'GL-7314' },
  { id: '3', name: 'Seasonal greens', quantity: '4 bunches', category: 'Produce', expiresInDays: 3, location: 'Noe Valley · 1.2 mi', donor: 'Greenhouse Co-op', description: 'A mix of kale, chard, and tender spinach.', image: 'greens', claimCode: 'GL-2851' },
  { id: '4', name: 'Oat milk cartons', quantity: '6 cartons', category: 'Dairy alternatives', expiresInDays: 12, location: 'Bernal Heights · 1.5 mi', donor: 'Alex T.', description: 'Unopened cartons, plenty of time left to enjoy.', image: 'oat', claimCode: 'GL-9402' },
]

export const pantryInventory: PantryItem[] = [
  { ...previewItems[0], id: 'inv-1', name: 'Organic strawberries', quantity: '1 basket', expiresInDays: 1, location: 'Your pantry', donor: 'Added by you', image: 'berries' },
  { ...previewItems[2], id: 'inv-2', name: 'Baby spinach', quantity: '1 bag', expiresInDays: 3, location: 'Your pantry', donor: 'Added by you' },
  { ...previewItems[3], id: 'inv-3', name: 'Brown rice', quantity: '2 kg', category: 'Pantry staples', expiresInDays: 45, location: 'Your pantry', donor: 'Added by you' },
  { ...previewItems[1], id: 'inv-4', name: 'Greek yogurt', quantity: '2 tubs', category: 'Dairy', expiresInDays: 0, location: 'Your pantry', donor: 'Added by you' },
]

export const previewPantryService: PantryService = {
  async listAvailable() { return previewItems },
  async listInventory() { return pantryInventory },
  async claimListing(listingId, claimCode) {
    const item = previewItems.find((entry) => entry.id === listingId)
    if (!item || item.claimCode.slice(-4) !== claimCode.trim()) return { success: false, message: 'That code doesn’t match this listing. Check with the person sharing it.' }
    return { success: true, message: 'Code verified. This preview doesn’t reserve food; connect the claim service to complete a pickup.' }
  },
  async createListing(draft) {
    const listing: PantryItem = { ...draft, id: `preview-${Date.now()}`, expiresInDays: 2, location: draft.location, donor: 'Preview listing', image: 'greens', claimCode: 'GL-0000' }
    return { success: true, listing, message: 'Preview only — this listing hasn’t been saved. Connect the listing service to publish it.' }
  },
}

export function expiryLabel(days: number) {
  if (days <= 0) return { label: 'Use today', tone: 'urgent' as const }
  if (days <= 2) return { label: `Use in ${days} day${days === 1 ? '' : 's'}`, tone: 'soon' as const }
  return { label: `Good for ${days} days`, tone: 'fresh' as const }
}
