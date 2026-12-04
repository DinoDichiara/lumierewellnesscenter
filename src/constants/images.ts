const BASE_URL =
  process.env.NEXT_PUBLIC_ASSETS_URL ??
  "https://assets.lumierewellnesscenter.com/lumiere_media_website";

export const IMAGES = {
    about: `${BASE_URL}/lucy_1.webp`,
    hero: `${BASE_URL}/IMG_3477.webp`,
    gallery_1: `${BASE_URL}/IMG_3611.webp`,
    gallery_2: `${BASE_URL}/IMG_3574.webp`,
    gallery_3: `${BASE_URL}/IMG_5206.webp`,
    gallery_4: `${BASE_URL}/IMG_5184.webp`,
    treatments_1: `${BASE_URL}/IMG_3517.webp`,
    treatments_2: `${BASE_URL}/IMG_5267.webp`,
    treatments_3: `${BASE_URL}/IMG_3499.webp`,
  }
  
export const image = (path: string) => `${BASE_URL}/${path}`;