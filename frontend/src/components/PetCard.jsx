export default function PetCard({ pet, onAdopt }) {
  const photo = pet.photos && pet.photos.length > 0 ? pet.photos[0] : null;
  const resolvedPhoto = photo && photo.startsWith('/uploads') ? photo : photo;

  return (
    <div className="card pet-card">
      {photo ? (
        <img className="pet-photo" src={resolvedPhoto} alt={pet.type} />
      ) : (
        <div className="pet-photo" />
      )}
      <div className="pet-title">{pet.type}</div>
      <div className="pet-meta">
        <span>{pet.gender}</span>
        <span>{pet.size}</span>
        <span>{pet.age}</span>
        <span>{pet.goodWithChildren ? 'kid friendly' : 'adults only'}</span>
      </div>
      <span className={'stamp ' + (pet.source === 'local' ? 'local' : 'external')}>
        {pet.source === 'local' ? 'shelter file' : 'partner network'}
      </span>
      <hr className="divider" />
      <button className="btn primary" onClick={() => onAdopt(pet)}>
        Start Adoption
      </button>
    </div>
  );
}
