import { carColors } from '../../data/collection'
import type { CarColor, VehicleModel } from '../../data/collection'

export default function VehicleImage({
  model,
  color,
  eager = false,
}: {
  model: VehicleModel
  color: CarColor
  eager?: boolean
}) {
  const colorIndex = carColors.findIndex((option) => option.name === color)
  return (
    <div className="model-image">
      <img
        className="model-color-strip"
        src={model.colorSheet}
        alt={`${color} ${model.name} concept ${model.type.toLowerCase()}, front three-quarter view`}
        style={{ left: `${colorIndex * -100}%` }}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
    </div>
  )
}
