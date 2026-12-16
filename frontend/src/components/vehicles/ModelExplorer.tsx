import { useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import {
  carColors,
  collectionStyles,
  vehicleModels,
} from '../../data/collection'
import type { BodyType, CarColor } from '../../data/collection'
import { formatDemoPrice, modelDetails } from '../../data/modelDetails'
import VehicleImage from './VehicleImage'

export default function ModelExplorer() {
  const [params, setParams] = useSearchParams()
  const model =
    vehicleModels.find((item) => item.id === params.get('model')) ??
    vehicleModels[0]
  const [color, setColor] = useState<CarColor>('White')
  const details = modelDetails[model.id]
  const specs = [
    ['Powertrain', details.powertrain],
    ['Power', details.power],
    ['0–100 km/h', details.acceleration],
    ['Transmission', details.transmission],
    ['Seats', String(details.seats)],
    ['Illustrative range', details.drivingRange],
  ]

  return (
    <>
      <div
        className="catalog-types"
        role="group"
        aria-label="Filter by body type"
      >
        {(Object.keys(collectionStyles) as BodyType[]).map((type) => (
          <button
            type="button"
            key={type}
            aria-pressed={model.type === type}
            onClick={() =>
              setParams({
                model: vehicleModels.find((item) => item.type === type)!.id,
              })
            }
          >
            {type}
          </button>
        ))}
      </div>
      <div className="catalog-explorer">
        <div
          className="model-picker"
          role="group"
          aria-label={`Choose a ${model.type} model`}
        >
          {vehicleModels
            .filter((item) => item.type === model.type)
            .map((item) => (
              <button
                type="button"
                key={item.id}
                aria-pressed={item.id === model.id}
                onClick={() => setParams({ model: item.id })}
              >
                <strong>{item.name}</strong>
                <span>
                  {formatDemoPrice(modelDetails[item.id].startingPrice)}
                </span>
              </button>
            ))}
        </div>
        <section
          className="catalog-detail"
          aria-labelledby="selected-model-title"
        >
          <div className="catalog-model-heading">
            <div>
              <h2 id="selected-model-title">{model.name}</h2>
              <p>{model.description}</p>
            </div>
            <span className="concept-label">Concept model</span>
          </div>
          <div className="catalog-overview">
            <div className="catalog-visual">
              <VehicleImage model={model} color={color} eager />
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
                      onClick={() => setColor(option.name)}
                    >
                      <span
                        className="swatch-dot"
                        style={{ backgroundColor: option.value }}
                      />
                    </button>
                  ))}
                </div>
                <span aria-live="polite">{color}</span>
              </div>
            </div>
            <dl className="spec-list">
              {specs.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="catalog-price">
            <div>
              <span>Demo starting price · VND</span>
              <strong>{formatDemoPrice(details.startingPrice)}</strong>
              <p>Sample value, not a dealership quote.</p>
            </div>
            <Link
              className="button button--primary"
              to={`/services?service=test-drive&model=${model.id}`}
            >
              Request a test drive
            </Link>
          </div>
        </section>
      </div>
    </>
  )
}
