// Renders the pet selector component.
import pawIcon from "../../../assets/booking/pet-paw.svg";
import "../../../styles/booking/PetSelector.css";

// "Select a Pet(s)" row on booking step 3 (Figma "Pet Tabs").
// allPets: saved and newly added pets, kept in a stable order
// pets: pets selected for this booking; clicking one toggles its selection
/**
 * Renders the saved-pet selector and its pet-management actions.
 * @param {Object} props - Pet records, selection state, and selection handlers.
 * @param {Array<Object>} props.pets - Pets available to include in the booking.
 * @param {string|number|null} props.activePetId - ID of the active pet.
 * @param {Array<string|number>} props.completedPetIds - IDs of pets with completed care details.
 * @param {Array<Object>} props.addablePets - Pets that can be added to the booking.
 * @param {Function} props.onSwitch - Called when a different pet is selected.
 * @param {Function} props.onRemove - Called when a pet is removed.
 * @param {Function} props.onAdd - Called when a saved pet is added.
 * @param {Function} props.onAddNew - Called to start adding a new pet.
 * @returns {JSX.Element} The pet selector and its controls.
 */
function PetSelector({ pets, allPets, activePetIds, onToggle, onAddNew, onEdit }) {
  return (
    <div className="pet-selector">
      <div className="pet-selector-label">
        <h2 id="pet-selector-title" className="pet-selector-title">
          Select a Pet(s)
        </h2>
        <span className="pet-selector-count">{pets.length} selected</span>
      </div>

      <div className="pet-selector-chips" role="group" aria-labelledby="pet-selector-title">
        {allPets.map((pet) => {
          const isActive = activePetIds.some((id) => String(id) === String(pet.id));
          const name = pet.name.trim() || "New pet";
          const subtitle = pet.breed.trim() || "Not filled in yet";

          return (
            <div key={pet.id} className={`pet-chip ${isActive ? "is-active" : ""}`.trim()}>
              <button type="button" className="pet-chip-main" aria-pressed={isActive} onClick={() => onToggle(pet.id)}>
                <span className="pet-chip-photo" aria-hidden="true">
                  <img src={pawIcon} alt="" />
                </span>
                <span className="pet-chip-text">
                  <span className="pet-chip-name">{name}</span>
                  <span className="pet-chip-subtitle">{subtitle}</span>
                </span>
              </button>
              {onEdit && !pet.isNew && (
                <button type="button" className="pet-chip-edit" onClick={() => onEdit(pet.id)}>
                  Edit pet
                </button>
              )}
            </div>
          );
        })}

        <button type="button" className="pet-chip-add" onClick={onAddNew}>
          + New pet
        </button>
      </div>

      <p className="pet-selector-hint">Click a pet to select or deselect it. Selected pets are highlighted.</p>
    </div>
  );
}

export default PetSelector;
