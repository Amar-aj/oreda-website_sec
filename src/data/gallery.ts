import coldRoomDoors from '@/assets/images/gallery/cold-room-doors.webp'
import coldRoomDoorsThumb from '@/assets/images/gallery/cold-room-doors-thumb.webp'
import coldRoomPanels from '@/assets/images/gallery/cold-room-panels.webp'
import coldRoomPanelsThumb from '@/assets/images/gallery/cold-room-panels-thumb.webp'
import coldRoomSite from '@/assets/images/gallery/cold-room-site.webp'
import coldRoomSiteThumb from '@/assets/images/gallery/cold-room-site-thumb.webp'
import oredaBuilding from '@/assets/images/gallery/oreda-building.webp'
import oredaBuildingThumb from '@/assets/images/gallery/oreda-building-thumb.webp'
import oredaEntrance from '@/assets/images/gallery/oreda-entrance.webp'
import oredaEntranceThumb from '@/assets/images/gallery/oreda-entrance-thumb.webp'
import rooftopAerial from '@/assets/images/gallery/rooftop-aerial.webp'
import rooftopAerialThumb from '@/assets/images/gallery/rooftop-aerial-thumb.webp'
import rooftopArray from '@/assets/images/gallery/rooftop-array.webp'
import rooftopArrayThumb from '@/assets/images/gallery/rooftop-array-thumb.webp'
import rooftopCampus from '@/assets/images/gallery/rooftop-campus.webp'
import rooftopCampusThumb from '@/assets/images/gallery/rooftop-campus-thumb.webp'

export type GalleryCategory = 'Rooftop Solar' | 'Solar Cold Room' | 'OREDA Building'

export interface GalleryPhoto {
  id: number
  src: string
  thumb: string
  category: GalleryCategory
  title: string
  caption: string
}

export const galleryPhotos: GalleryPhoto[] = [
  {
    id: 1,
    src: oredaBuilding,
    thumb: oredaBuildingThumb,
    category: 'OREDA Building',
    title: 'OREDA Limited building',
    caption: 'Aerial view of the OREDA Limited building and its front garden.',
  },
  {
    id: 2,
    src: rooftopArray,
    thumb: rooftopArrayThumb,
    category: 'Rooftop Solar',
    title: 'Rooftop solar array',
    caption: 'Rows of solar panels installed on a building rooftop.',
  },
  {
    id: 3,
    src: coldRoomDoors,
    thumb: coldRoomDoorsThumb,
    category: 'Solar Cold Room',
    title: 'Solar powered cold room',
    caption: 'A solar powered cold room with panels mounted overhead.',
  },
  {
    id: 4,
    src: rooftopCampus,
    thumb: rooftopCampusThumb,
    category: 'Rooftop Solar',
    title: 'Solar on a multi-storey building',
    caption: 'Aerial view of a rooftop solar installation on a multi-storey building.',
  },
  {
    id: 5,
    src: coldRoomPanels,
    thumb: coldRoomPanelsThumb,
    category: 'Solar Cold Room',
    title: 'Cold room solar canopy',
    caption: 'Two rows of solar panels above the cold room, beside cultivated land.',
  },
  {
    id: 6,
    src: rooftopAerial,
    thumb: rooftopAerialThumb,
    category: 'Rooftop Solar',
    title: 'Rooftop installation from above',
    caption: 'Solar panels laid out across a flat rooftop.',
  },
  {
    id: 7,
    src: coldRoomSite,
    thumb: coldRoomSiteThumb,
    category: 'Solar Cold Room',
    title: 'Cold room field site',
    caption: 'The solar cold room unit at its field site.',
  },
  {
    id: 8,
    src: oredaEntrance,
    thumb: oredaEntranceThumb,
    category: 'OREDA Building',
    title: 'OREDA Limited entrance',
    caption: 'Front entrance of the OREDA Limited building.',
  },
]
