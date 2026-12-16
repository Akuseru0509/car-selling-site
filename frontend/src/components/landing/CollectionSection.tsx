import { useState } from 'react'
import { Link } from 'react-router'
import Icon from '../Icon'
import VehicleModelCard from '../vehicles/VehicleModelCard'
import { collectionStyles, vehicleModels } from '../../data/collection'
import type { BodyType, CarColor } from '../../data/collection'
export default function CollectionSection() {
  const [bodyType, setBodyType] = useState<BodyType>('Grand tourer')
  const [selectedColors, setSelectedColors] = useState<
    Partial<Record<string, CarColor>>
  >({})
  const visibleModels = vehicleModels.filter((model) => model.type === bodyType)

  return (
    <section id="collection" className="collection page-gutter">
      <div className="section-heading">
        <h2>
          Not just a car.
          <br />
          Your kind of drive.
        </h2>
        <p>
          Different lives. Different roads.
          <br /> Start with what moves you.
        </p>
      </div>
      <div
        className="collection-tabs"
        role="group"
        aria-label="Explore body styles"
      >
        {(Object.keys(collectionStyles) as BodyType[]).map((style) => (
          <button
            key={style}
            aria-pressed={bodyType === style}
            onClick={() => setBodyType(style)}
          >
            {style}
            <Icon name="arrow" />
          </button>
        ))}
      </div>
      <div className="collection-story" aria-live="polite">
        <h3>{collectionStyles[bodyType].title}</h3>
        <div>
          <p>{collectionStyles[bodyType].text}</p>
          <Link
            className="text-link"
            to={`/models?model=${visibleModels[0].id}`}
          >
            Explore specifications & prices
            <Icon name="arrow" />
          </Link>
        </div>
      </div>
      <div className="model-grid" aria-label={`${bodyType} concept models`}>
        {visibleModels.map((model) => (
          <VehicleModelCard
            key={model.id}
            model={model}
            detailsHref={`/models?model=${model.id}`}
            color={selectedColors[model.id] ?? 'White'}
            onColorChange={(color) =>
              setSelectedColors((previous) => ({
                ...previous,
                [model.id]: color,
              }))
            }
          />
        ))}
      </div>
      <p className="concept-note">
        Illustrative concept models with AI-generated imagery. Explore each in
        white, black, and gray. Actual model range and availability will depend
        on your selected dealership.
      </p>
    </section>
  )
}
