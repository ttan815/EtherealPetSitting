// Renders the pet care details page page.
import { useState } from "react";
import BookingLayout from "../components/booking/select-service/BookingLayout";
import BookingSummaryStrip from "../components/booking/select-pet/BookingSummaryStrip";
import PetSelector from "../components/booking/select-pet/PetSelector";
import Button from "../components/form/Button";
import { BOOKING_SERVICES } from "../constants/booking/booking-services";
import { fromDateKey } from "../utils/calendar-dates";
import { getSavedPets } from "../services/customer-dashboard/pet-service";
import "../styles/booking/PetCareDetailsPage.css";

function ReminderFromEli({ value, onChange }) {
  return (
    <section className="pet-reminder" aria-labelledby="pet-reminder-title">
      <div className="pet-reminder-icon" aria-hidden="true">i</div>
      <div className="pet-reminder-content">
        <p className="pet-reminder-eyebrow">REMINDER FROM ELL</p>
        <h2 id="pet-reminder-title">As your pet is being watched by Ell, is your dog reactive around mobility aids such as canes when on walks?</h2>
        <div className="pet-reminder-choices" role="group" aria-label="Is your dog reactive around mobility aids?">
          {["Yes", "No", "Not sure"].map((answer) => (
            <button
              key={answer}
              type="button"
              className={`pet-reminder-choice ${value.answer === answer ? "is-selected" : ""}`.trim()}
              aria-pressed={value.answer === answer}
              onClick={() => onChange({ ...value, answer })}
            >
              {answer}
            </button>
          ))}
        </div>
        <textarea
          className="pet-reminder-details"
          aria-label="Additional reminder details (optional)"
          placeholder="Add any details we should know (optional)"
          value={value.details}
          onChange={(event) => onChange({ ...value, details: event.target.value })}
          rows={1}
        />
      </div>
    </section>
  );
}

function createNewPet() {
  return {
    id: `new-pet-${Date.now()}`,
    isNew: true,
    name: "",
    breed: "",
    age: "",
    medication: "",
    diet: "",
    allergies: "",
    medicalConditions: "",
    careInstructions: "",
    saveToProfile: true,
  };
}

// Step 3 of booking: care details for each pet (Figma "Customer - Pet & Care Details").
// Starts with one saved pet; customers can add more saved pets or a new pet if needed.
/**
 * Renders the pet-care details step of the booking flow.
 * @param {{booking: Object, updateBooking: Function, onBack: Function, onContinue: Function}} props - Booking data and step controls.
 * @returns {JSX.Element} The pet-care details page.
 */
export default function PetCareDetailsPage({ booking, updateBooking, onBack, onContinue, onAddAnother, onEditPet }) {
  const [reminder, setReminder] = useState(() => booking.reminderFromEli ?? { answer: "", details: "" });
  const services = BOOKING_SERVICES.filter((service) => booking.serviceIds.includes(service.id));
  const savedPets = getSavedPets();
  const pets = booking.pets ?? savedPets.slice(0, 1);
  const canContinue = pets.length > 0;

  function updatePets(nextPets) {
    updateBooking({ pets: nextPets });
  }

  function updateReminder(nextReminder) {
    setReminder(nextReminder);
    updateBooking({ reminderFromEli: nextReminder });
  }

  function togglePet(petId) {
    const selected = pets.some((pet) => String(pet.id) === String(petId));
    if (selected) {
      updatePets(pets.filter((pet) => String(pet.id) !== String(petId)));
      return;
    }
    const petToSelect = savedPets.find((pet) => String(pet.id) === String(petId));
    if (petToSelect) updatePets([...pets, petToSelect]);
  }

  function continueWithSelectedPets() {
    updatePets(pets);
    onContinue();
  }

  const actions = (
    <>
      <Button variant="outline" type="button" onClick={onBack}>
        Back
      </Button>
      {onAddAnother && (
        <Button variant="outline" type="button" onClick={onAddAnother}>
          Add Another Service
        </Button>
      )}
      <Button type="button" disabled={!canContinue} onClick={continueWithSelectedPets}>
        {onAddAnother ? "Continue to Cart" : "Continue to Review"}
      </Button>
    </>
  );

  return (
    <BookingLayout
      currentStep={3}
      title="Pet & Care Details"
      description="Choose which pets to include in this booking. You can update their profiles from your dashboard."
      actions={actions}
    >
      <BookingSummaryStrip services={services} date={fromDateKey(booking.dateKey)} time={booking.time} />

      <ReminderFromEli value={reminder} onChange={updateReminder} />

      <section className="booking-panel pet-care-details" aria-labelledby="pet-selector-title">
        <PetSelector
          pets={pets}
          allPets={[...savedPets, ...pets.filter((pet) => pet.isNew)]}
          activePetIds={pets.map((pet) => pet.id)}
          onToggle={togglePet}
          onAddNew={() => updatePets([...pets, createNewPet()])}
          onEdit={onEditPet}
        />
      </section>
    </BookingLayout>
  );
}
