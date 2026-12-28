/** Local product artwork. No network lookup or runtime icon service. */
import mastercard from './mastercard.svg'
import visa from './visa.svg'

export type BrandAsset = {
  name: string
  light: string
  dark: string
  tileArtwork?: string
  tileBackground?: string
  proportion: number
  scale: number
}
const src = (file: { src: string } | string) => (typeof file === 'string' ? file : file.src)

export const brandMarks = {
  visa: { name: 'Visa', light: src(visa), dark: src(visa), proportion: 1.56, scale: 0.9 },
  mastercard: { name: 'Mastercard', light: src(mastercard), dark: src(mastercard), proportion: 1.56, scale: 0.9 },
} satisfies Record<string, BrandAsset>
export type BrandName = keyof typeof brandMarks
