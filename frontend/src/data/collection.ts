import aster from '../assets/models/aster-gt.webp'
import vela from '../assets/models/vela-gt.webp'
import solace from '../assets/models/solace-gt.webp'
import ridge from '../assets/models/ridge.webp'
import atlas from '../assets/models/atlas.webp'
import summit from '../assets/models/summit.webp'
import linea from '../assets/models/linea.webp'
import aura from '../assets/models/aura.webp'
import meridian from '../assets/models/meridian.webp'

export const carColors = [
  { name: 'White', value: '#f7f8fa' },
  { name: 'Black', value: '#171b20' },
  { name: 'Gray', value: '#8b9097' },
] as const

export type CarColor = (typeof carColors)[number]['name']
export type BodyType = 'Grand tourer' | 'SUV' | 'Sedan'

export interface VehicleModel {
  id: string
  name: string
  type: BodyType
  description: string
  colorSheet: string
}

export const collectionStyles: Record<
  BodyType,
  { title: string; text: string }
> = {
  'Grand tourer': {
    title: 'For the long way home.',
    text: 'Sculpted lines. An open road. Discover a different kind of everyday escape.',
  },
  SUV: {
    title: 'Room for what comes next.',
    text: 'From weekday routines to weekends away, explore a drive with space for more.',
  },
  Sedan: {
    title: 'Every day, considered.',
    text: 'A composed drive and thoughtful comfort. Find a balance that feels like you.',
  },
}

export const vehicleModels: VehicleModel[] = [
  {
    id: 'aster-gt',
    name: 'Aster GT',
    type: 'Grand tourer',
    description: 'Classic proportions. A sporting spirit.',
    colorSheet: aster,
  },
  {
    id: 'vela-gt',
    name: 'Vela GT',
    type: 'Grand tourer',
    description: 'A fluid silhouette with a forward-looking edge.',
    colorSheet: vela,
  },
  {
    id: 'solace-gt',
    name: 'Solace GT',
    type: 'Grand tourer',
    description: 'An expressive take on the grand touring tradition.',
    colorSheet: solace,
  },
  {
    id: 'ridge',
    name: 'Ridge',
    type: 'SUV',
    description: 'Athletic lines for everyday adventures.',
    colorSheet: ridge,
  },
  {
    id: 'atlas',
    name: 'Atlas',
    type: 'SUV',
    description: 'A bold presence with a rugged point of view.',
    colorSheet: atlas,
  },
  {
    id: 'summit',
    name: 'Summit',
    type: 'SUV',
    description: 'A streamlined shape for a fresh perspective.',
    colorSheet: summit,
  },
  {
    id: 'linea',
    name: 'Linea',
    type: 'Sedan',
    description: 'A sharp, contemporary take on the everyday sedan.',
    colorSheet: linea,
  },
  {
    id: 'aura',
    name: 'Aura',
    type: 'Sedan',
    description: 'Flowing lines and a quietly modern character.',
    colorSheet: aura,
  },
  {
    id: 'meridian',
    name: 'Meridian',
    type: 'Sedan',
    description: 'A composed silhouette with a formal finish.',
    colorSheet: meridian,
  },
]
