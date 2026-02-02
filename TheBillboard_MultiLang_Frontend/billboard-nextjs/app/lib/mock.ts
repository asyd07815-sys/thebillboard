export type Billboard = {
  id: number
  title: string
  city: string
  price_per_day: number
  impressions: number
  latitude: number
  longitude: number
  image_url: string
}

export const mockBillboards: Billboard[] = [
  {
    id: 1,
    title: "King Fahd Road Billboard",
    city: "Riyadh",
    price_per_day: 250,
    impressions: 120000,
    latitude: 24.7136,
    longitude: 46.6753,
    image_url: "https://images.unsplash.com/photo-1520975979654-9f6c1e43f0aa?auto=format&fit=crop&w=1200&q=60"
  },
  {
    id: 2,
    title: "Jeddah Corniche Billboard",
    city: "Jeddah",
    price_per_day: 180,
    impressions: 90000,
    latitude: 21.5433,
    longitude: 39.1728,
    image_url: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=60"
  },
  {
    id: 3,
    title: "Airport Road Billboard",
    city: "Dammam",
    price_per_day: 140,
    impressions: 65000,
    latitude: 26.4207,
    longitude: 50.0888,
    image_url: "https://images.unsplash.com/photo-1526481280695-3c687fd5432c?auto=format&fit=crop&w=1200&q=60"
  }
]
