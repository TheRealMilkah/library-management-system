
import { useState } from 'react'
import Navbar from '../components/Navbar'

function SpaceBookingPage() {
  const [formData, setFormData] = useState({
    space: '',
    date: '',
    startTime: '',
    endTime: '',
  })

  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const today = new Date()
  const minimumDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0'),
  ].join('-')

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }))

    setMessage('')
    setError('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setMessage('')
    setError('')

    if (formData.date < minimumDate) {
      setError('Please select today or a future date.')
      return
    }

    if (formData.endTime <= formData.startTime) {
      setError('End time must be later than start time.')
      return
    }

    setMessage(
      'Your booking details have been validated. Booking submission to the server is not yet configured.'
    )
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />

      <section className="mx-auto max-w-2xl px-6 py-10">
        <div className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
          <h1 className="mb-2 text-3xl font-bold text-slate-900">
            Book a Library Space
          </h1>

          <p className="mb-8 text-slate-600">
            Select a space and choose your preferred booking date and time.
          </p>

          {error && (
            <div className="mb-5 rounded-lg bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          )}

          {message && (
            <div className="mb-5 rounded-lg bg-blue-50 p-4 text-sm text-blue-700">
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="space"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Select Library Space
              </label>

              <select
                id="space"
                name="space"
                value={formData.space}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="">Choose a space</option>
                <option value="Study Room">Study Room</option>
                <option value="Discussion Room">Discussion Room</option>
                <option value="Computer Lab">Computer Lab</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="date"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Booking Date
              </label>

              <input
                id="date"
                name="date"
                type="date"
                value={formData.date}
                onChange={handleChange}
                min={minimumDate}
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="startTime"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Start Time
                </label>

                <input
                  id="startTime"
                  name="startTime"
                  type="time"
                  value={formData.startTime}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label
                  htmlFor="endTime"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  End Time
                </label>

                <input
                  id="endTime"
                  name="endTime"
                  type="time"
                  value={formData.endTime}
                  onChange={handleChange}
                  required
                  min={formData.startTime || undefined}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-blue-600 px-4 py-3 font-medium text-white transition hover:bg-blue-700"
            >
              Validate Booking Details
            </button>
          </form>
        </div>
      </section>
    </main>
  )
}

export default SpaceBookingPage
