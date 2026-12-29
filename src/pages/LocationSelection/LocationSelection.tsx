import { useState } from 'react'
import {
  dashboardLocations,
  type DashboardLocation,
} from '../../services/dashboardService'
import './LocationSelection.css'

interface LocationSelectionPageProps {
  onBackToRegistration: () => void
  onLocationSelected: (location: DashboardLocation) => void
}

function isDashboardLocation(value: string): value is DashboardLocation {
  return dashboardLocations.some((supportedLocation) => supportedLocation === value)
}

function LocationSelectionPage({
  onBackToRegistration,
  onLocationSelected,
}: LocationSelectionPageProps) {
  const [location, setLocation] = useState<DashboardLocation | ''>('')

  const handleLocationSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (location) onLocationSelected(location)
  }

  return (
    <main className="account-setup location-setup">
      <section className="setup-card location-card">
        <div className="setup-heading">
          <span className="step-number">4</span>
          <h2>Location Selection</h2>
        </div>

        <form onSubmit={handleLocationSave}>
          <h3>Select Your Location</h3>

          <div className="map-preview" role="status">
            <p>Map preview will be available after location service integration.</p>
          </div>

          <label className="location-field">
            <span>Area</span>
            <select
              value={location}
              required
              onChange={(event) => {
                const value = event.target.value
                setLocation(isDashboardLocation(value) ? value : '')
              }}
            >
              <option value="">Select a supported monitoring area</option>
              {dashboardLocations.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </label>
          <p className="location-status">
            Select an area already supported by the dashboard. No GPS data is
            collected, and this selection is not saved to an account.
          </p>

          <button
            type="submit"
            className="setup-button"
            disabled={!location}
          >
            Continue to Dashboard
          </button>
          <button type="button" className="back-button" onClick={onBackToRegistration}>
            Back to Registration
          </button>
        </form>
      </section>
    </main>
  )
}

export default LocationSelectionPage
