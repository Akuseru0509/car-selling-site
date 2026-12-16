import { Link } from 'react-router'
import VehicleImage from './VehicleImage'
import { carColors } from '../../data/collection'
import type { CarColor, VehicleModel } from '../../data/collection'

interface VehicleModelCardProps {
  model: VehicleModel
  color: CarColor
  onColorChange: (color: CarColor) => void
  detailsHref?: string
}

export default function VehicleModelCard({
  model,
  color,
  onColorChange,
  detailsHref,
}: VehicleModelCardProps) {
  return (
    <article className="model-card" aria-labelledby={`${model.id}-title`}>
      <VehicleImage model={model} color={color} />
      <div className="model-heading">
        <h4 id={`${model.id}-title`}>
          {detailsHref ? (
            <Link to={detailsHref}>{model.name}</Link>
          ) : (
            model.name
          )}
        </h4>
        <span>{model.type}</span>
      </div>
      <p className="model-description">{model.description}</p>
      <div className="model-colors">
        <div
          className="model-swatches"
          role="group"
          aria-label={`Choose ${model.name} color`}
        >
          {carColors.map((option) => (
            <button
              key={option.name}
              className="model-swatch"
              type="button"
              aria-label={option.name}
              aria-pressed={color === option.name}
              onClick={() => onColorChange(option.name)}
            >
              <span
                className="swatch-dot"
                style={{ backgroundColor: option.value }}
              />
            </button>
          ))}
        </div>
        <span className="model-color-name" aria-live="polite">
          {color}
        </span>
      </div>
    </article>
  )
}
