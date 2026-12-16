import { useState } from 'react';
import Icon from '../Icon';
import { PROPERTY, type Room } from './propertyData';
import { useVersionB } from './variant';

const money = (n: number) => `${PROPERTY.currency} ${n.toLocaleString('en-AU', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

/** Pricing: "From AU$ 740.00 wk / person", or the standard price struck through with the saving, then the sale price */
function Pricing({ room, layout, plainPromo }: { room: Room; layout: 'grid' | 'list'; plainPromo?: boolean }) {
  // Version B names the saving on its own line; the Find a room page keeps the % OFF pill
  const b = useVersionB() && !plainPromo;
  const off = room.was ? Math.round((1 - room.price / room.was) * 100) : 0;
  return (
    <div className={`v3-room__pricing${room.was ? ' is-discounted' : ''}`}>
      {room.was ? (
        <>
          <p className="v3-room__standard">
            From <s>{money(room.was)}</s>
            {off > 0 && !b && <span className="v3-room__promo">{off}% OFF</span>}
          </p>
          {/* Version B: the saving named, on its own line (Pill, Caution, S, with a tag) */}
          {off > 0 && b && (
            <p className="v3-room__promo is-direct-debit">
              <Icon name="tag" size={14} />
              {off}% off with Direct Debit
            </p>
          )}
        </>
      ) : (
        layout === 'list' && <p className="v3-room__standard">From</p>
      )}
      <p className="v3-room__sale">
        {!room.was && layout === 'grid' && <span className="v3-room__from">From</span>}
        <strong>{money(room.price)}</strong>
        <span>wk / person</span>
      </p>
    </div>
  );
}

function Tag({ room }: { room: Room }) {
  if (!room.tag) return null;
  return (
    <span className="v3-room__tag">
      <Icon name={room.tag.icon} />
      {room.tag.label}
    </span>
  );
}

/** Figma: Room card, Type=Find rooms: Location (Pill, Neutral, M, with the MapPin icon) */
function Location({ name }: { name: string }) {
  return (
    <span className="v3-room__location">
      <Icon name="mapPin" />
      {name}
    </span>
  );
}

/**
 * Figma: Room card (Design System 79:8253). Grid: photo with an optional tag, category,
 * name, view options and the price at the foot. List: the photo (with a Photo | Floor plan
 * switch) beside the name and price, size and views, a two-line description and feature
 * pills; no buttons, the whole card opens the room.
 */
export default function RoomCard({
  room,
  layout,
  href,
  location,
}: {
  room: Room;
  layout: 'grid' | 'list';
  href?: string;
  /** Find a room (Type=Find rooms): the property, in a white pill at the foot of the photo */
  location?: string;
}) {
  // Version B: the name links to the room's page, and the link covers the whole card
  const name = href ? (
    <a className="v3-room__link" href={href}>
      {room.name}
    </a>
  ) : (
    room.name
  );

  const [plan, setPlan] = useState(false);
  const b = useVersionB();

  if (layout === 'grid') {
    return (
      <article className="v3-room v3-room--grid">
        <div className="v3-room__image">
          <img src={room.image} alt="" loading="lazy" />
          <Tag room={room} />
          {location && <Location name={location} />}
        </div>
        <div className="v3-room__body">
          <div className="v3-room__text">
            <p className="type-eyebrow v3-room__category">{room.category}</p>
            <h3 className="type-h4 v3-room__name">{name}</h3>
            {/* Version B: a discounted card gives the views' line to the saving */}
            {room.options && !(b && room.was) && <p className="v3-room__options">{room.options}</p>}
          </div>
          <Pricing room={room} layout="grid" plainPromo={!!location} />
        </div>
      </article>
    );
  }

  return (
    <article className="v3-room v3-room--list">
      <div className={`v3-room__image${plan ? ' is-plan' : ''}`}>
        <img src={plan ? room.floorPlan : room.image} alt={plan ? `Floor plan of the ${room.name}` : ''} loading="lazy" />
        {!plan && <Tag room={room} />}
        {location && <Location name={location} />}
        <div className="v3-switch v3-room__switch" role="group" aria-label="Show">
          <button type="button" className={plan ? '' : 'is-active'} aria-pressed={!plan} onClick={() => setPlan(false)}>
            <Icon name="image" />
            Photo
          </button>
          <button type="button" className={plan ? 'is-active' : ''} aria-pressed={plan} onClick={() => setPlan(true)}>
            <Icon name="squaresFour" />
            Floor plan
          </button>
        </div>
      </div>
      <div className="v3-room__body">
        <div className="v3-room__header">
          <div className="v3-room__text">
            <p className="type-eyebrow v3-room__category">{room.category}</p>
            <h3 className="type-h4 v3-room__name">{name}</h3>
          </div>
          <Pricing room={room} layout="list" plainPromo={!!location} />
        </div>
        <p className="v3-room__meta">
          {room.size}
          {room.options && (
            <>
              <span aria-hidden> • </span>
              {room.options}
            </>
          )}
        </p>
        <p className="v3-room__description">{room.description}</p>
        <ul className="v3-room__features">
          {room.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
