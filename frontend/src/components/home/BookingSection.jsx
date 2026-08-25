import { useMemo, useState } from "react";
import axios from "axios";

const API_URL =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.VITE_API_URL || "http://localhost:5000");

const services = [
  {
    id: "haircut",
    name: "Haircut",
    duration: 30,
    price: 25,
    icon: "bi-scissors",
  },
  {
    id: "skin-fade",
    name: "Skin Fade",
    duration: 45,
    price: 30,
    icon: "bi-stars",
  },
  {
    id: "beard-trim",
    name: "Beard Trim",
    duration: 20,
    price: 15,
    icon: "bi-person",
  },
  {
    id: "haircut-beard",
    name: "Haircut + Beard",
    duration: 60,
    price: 40,
    icon: "bi-gem",
  },
];

const barbers = [
  {
    id: "james",
    name: "James",
    role: "Senior Barber",
  },
  {
    id: "liam",
    name: "Liam",
    role: "Fade Specialist",
  },
  {
    id: "mason",
    name: "Mason",
    role: "Beard Specialist",
  },
  {
    id: "ethan",
    name: "Ethan",
    role: "Senior Barber",
  },
];

const steps = [
  "Service",
  "Barber",
  "Date",
  "Time",
  "Details",
  "Done",
];

function BookingSection() {
  const [step, setStep] = useState(0);

  const [service, setService] = useState(null);
  const [barber, setBarber] = useState(null);
  const [date, setDate] = useState("");
  const [time, setTime] = useState(null);

  const [slots, setSlots] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [bookingLoading, setBookingLoading] = useState(false);

  const [error, setError] = useState("");

  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [confirmation, setConfirmation] = useState(null);

  const today = useMemo(() => {
    return new Date().toISOString().split("T")[0];
  }, []);


  // ==========================================================
  // LOAD LIVE GOOGLE CALENDAR AVAILABILITY
  // ==========================================================

  const loadAvailability = async () => {
    if (!service || !barber || !date) {
      return;
    }

    setLoadingSlots(true);
    setError("");
    setSlots([]);
    setTime(null);

    try {
      const response = await axios.get(
        `${API_URL}/api/availability`,
        {
          params: {
            barber: barber.id,
            service: service.id,
            date,
          },
        }
      );

      setSlots(response.data.availableSlots || []);

      if (response.data.closed) {
        setError(
          "The barbershop is closed on this date."
        );
      } else if (
        !response.data.availableSlots?.length
      ) {
        setError(
          "No appointments are available on this date."
        );
      }

      setStep(3);

    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
          "Unable to load availability."
      );
    } finally {
      setLoadingSlots(false);
    }
  };


  // ==========================================================
  // CREATE REAL BOOKING
  // ==========================================================

  const confirmBooking = async () => {
    setError("");

    if (
      !customer.name ||
      !customer.email ||
      !customer.phone
    ) {
      setError(
        "Please complete all customer details."
      );
      return;
    }

    setBookingLoading(true);

    try {
      const response = await axios.post(
        `${API_URL}/api/bookings`,
        {
          barber: barber.id,
          service: service.id,
          date,
          time: time.start,
          name: customer.name,
          email: customer.email,
          phone: customer.phone,
        }
      );

      setConfirmation(response.data.booking);
      setStep(5);

    } catch (err) {
      console.error(err);

      const message =
        err.response?.data?.message ||
        "Unable to create your booking.";

      setError(message);

      if (
        err.response?.data?.code ===
        "SLOT_UNAVAILABLE"
      ) {
        await loadAvailability();
      }

    } finally {
      setBookingLoading(false);
    }
  };


  // ==========================================================
  // RESET
  // ==========================================================

  const resetBooking = () => {
    setStep(0);

    setService(null);
    setBarber(null);
    setDate("");
    setTime(null);

    setSlots([]);
    setError("");

    setCustomer({
      name: "",
      email: "",
      phone: "",
    });

    setConfirmation(null);
  };


  return (
    <section id="booking" className="booking-section">

      <div className="booking-shell">

        <div className="booking-heading">

          <div className="section-label">
            <span></span>
            Book Appointment
          </div>

          <h2>
            YOUR NEXT CUT.
            <br />
            BOOKED IN MINUTES.
          </h2>

          <p>
            Choose your service, barber and preferred
            appointment time. Availability is checked live.
          </p>

        </div>


        <div className="booking-panel">

          {/* ================================================= */}
          {/* PROGRESS */}
          {/* ================================================= */}

          <div className="booking-progress">

            {steps.map((label, index) => (

              <div
                className={`booking-progress-step ${
                  index === step ? "active" : ""
                } ${
                  index < step ? "complete" : ""
                }`}
                key={label}
              >

                <div className="progress-number">
                  {index < step ? (
                    <i className="bi bi-check"></i>
                  ) : (
                    String(index + 1).padStart(2, "0")
                  )}
                </div>

                <span>{label}</span>

              </div>

            ))}

          </div>


          {/* ================================================= */}
          {/* ERROR */}
          {/* ================================================= */}

          {error && (
            <div className="booking-error">
              <i className="bi bi-exclamation-circle"></i>
              <span>{error}</span>
            </div>
          )}


          {/* ================================================= */}
          {/* STEP 1 - SERVICE */}
          {/* ================================================= */}

          {step === 0 && (

            <div className="booking-step booking-step-enter">

              <div className="booking-step-title">
                <span>01</span>
                <div>
                  <small>Select Service</small>
                  <h3>WHAT ARE WE GETTING?</h3>
                </div>
              </div>

              <div className="booking-services-grid">

                {services.map((item) => (

                  <button
                    key={item.id}
                    className={`booking-service-card ${
                      service?.id === item.id
                        ? "selected"
                        : ""
                    }`}
                    onClick={() => setService(item)}
                  >

                    <div className="booking-service-icon">
                      <i className={`bi ${item.icon}`}></i>
                    </div>

                    <h4>{item.name}</h4>

                    <p>
                      {item.duration} minutes
                    </p>

                    <strong>£{item.price}</strong>

                    <div className="selection-check">
                      <i className="bi bi-check-lg"></i>
                    </div>

                  </button>

                ))}

              </div>

              <div className="booking-actions">
                <span></span>

                <button
                  className="booking-next"
                  disabled={!service}
                  onClick={() => setStep(1)}
                >
                  Choose Barber
                  <i className="bi bi-arrow-right"></i>
                </button>
              </div>

            </div>

          )}


          {/* ================================================= */}
          {/* STEP 2 - BARBER */}
          {/* ================================================= */}

          {step === 1 && (

            <div className="booking-step booking-step-enter">

              <div className="booking-step-title">
                <span>02</span>
                <div>
                  <small>Select Barber</small>
                  <h3>WHO'S DOING THE CUT?</h3>
                </div>
              </div>

              <div className="booking-barbers-grid">

                {barbers.map((item) => (

                  <button
                    key={item.id}
                    className={`booking-barber-card ${
                      barber?.id === item.id
                        ? "selected"
                        : ""
                    }`}
                    onClick={() => setBarber(item)}
                  >

                    <div className="booking-barber-avatar">
                      {item.name.charAt(0)}
                    </div>

                    <h4>{item.name}</h4>
                    <span>{item.role}</span>

                    <div className="selection-check">
                      <i className="bi bi-check-lg"></i>
                    </div>

                  </button>

                ))}

              </div>

              <div className="booking-actions">

                <button
                  className="booking-back"
                  onClick={() => setStep(0)}
                >
                  <i className="bi bi-arrow-left"></i>
                  Back
                </button>

                <button
                  className="booking-next"
                  disabled={!barber}
                  onClick={() => setStep(2)}
                >
                  Choose Date
                  <i className="bi bi-arrow-right"></i>
                </button>

              </div>

            </div>

          )}


          {/* ================================================= */}
          {/* STEP 3 - DATE */}
          {/* ================================================= */}

          {step === 2 && (

            <div className="booking-step booking-step-enter">

              <div className="booking-step-title">
                <span>03</span>
                <div>
                  <small>Select Date</small>
                  <h3>WHEN ARE YOU COMING?</h3>
                </div>
              </div>

              <div className="booking-date-area">

                <label>
                  Appointment Date

                  <input
                    type="date"
                    min={today}
                    value={date}
                    onChange={(e) =>
                      setDate(e.target.value)
                    }
                  />
                </label>

                <div className="booking-summary-mini">

                  <div>
                    <span>Service</span>
                    <strong>{service.name}</strong>
                  </div>

                  <div>
                    <span>Barber</span>
                    <strong>{barber.name}</strong>
                  </div>

                  <div>
                    <span>Duration</span>
                    <strong>
                      {service.duration} min
                    </strong>
                  </div>

                </div>

              </div>

              <div className="booking-actions">

                <button
                  className="booking-back"
                  onClick={() => setStep(1)}
                >
                  <i className="bi bi-arrow-left"></i>
                  Back
                </button>

                <button
                  className="booking-next"
                  disabled={!date || loadingSlots}
                  onClick={loadAvailability}
                >

                  {loadingSlots
                    ? "Checking..."
                    : "Find Times"}

                  {!loadingSlots && (
                    <i className="bi bi-arrow-right"></i>
                  )}

                </button>

              </div>

            </div>

          )}


          {/* ================================================= */}
          {/* STEP 4 - LIVE TIME SLOTS */}
          {/* ================================================= */}

          {step === 3 && (

            <div className="booking-step booking-step-enter">

              <div className="booking-step-title">
                <span>04</span>
                <div>
                  <small>Live Availability</small>
                  <h3>CHOOSE YOUR TIME.</h3>
                </div>
              </div>

              <div className="booking-date-selected">
                <i className="bi bi-calendar3"></i>

                <span>
                  {new Date(
                    `${date}T12:00:00`
                  ).toLocaleDateString(
                    "en-GB",
                    {
                      weekday: "long",
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    }
                  )}
                </span>

                <button
                  onClick={() => setStep(2)}
                >
                  Change
                </button>
              </div>


              {slots.length > 0 && (

                <div className="booking-times-grid">

                  {slots.map((slot) => (

                    <button
                      key={`${slot.start}-${slot.end}`}
                      className={`booking-time ${
                        time?.start === slot.start
                          ? "selected"
                          : ""
                      }`}
                      onClick={() => setTime(slot)}
                    >
                      <strong>{slot.start}</strong>
                      <small>{slot.end}</small>
                    </button>

                  ))}

                </div>

              )}


              <div className="booking-actions">

                <button
                  className="booking-back"
                  onClick={() => setStep(2)}
                >
                  <i className="bi bi-arrow-left"></i>
                  Back
                </button>

                <button
                  className="booking-next"
                  disabled={!time}
                  onClick={() => setStep(4)}
                >
                  Your Details
                  <i className="bi bi-arrow-right"></i>
                </button>

              </div>

            </div>

          )}


          {/* ================================================= */}
          {/* STEP 5 - CUSTOMER DETAILS */}
          {/* ================================================= */}

          {step === 4 && (

            <div className="booking-step booking-step-enter">

              <div className="booking-step-title">
                <span>05</span>
                <div>
                  <small>Your Details</small>
                  <h3>ALMOST DONE.</h3>
                </div>
              </div>

              <div className="booking-details-layout">

                <div className="booking-form">

                  <label>
                    Full Name

                    <input
                      type="text"
                      placeholder="John Smith"
                      value={customer.name}
                      onChange={(e) =>
                        setCustomer({
                          ...customer,
                          name: e.target.value,
                        })
                      }
                    />
                  </label>

                  <label>
                    Email Address

                    <input
                      type="email"
                      placeholder="john@example.com"
                      value={customer.email}
                      onChange={(e) =>
                        setCustomer({
                          ...customer,
                          email: e.target.value,
                        })
                      }
                    />
                  </label>

                  <label>
                    Phone Number

                    <input
                      type="tel"
                      placeholder="07123 456789"
                      value={customer.phone}
                      onChange={(e) =>
                        setCustomer({
                          ...customer,
                          phone: e.target.value,
                        })
                      }
                    />
                  </label>

                </div>


                <div className="booking-final-summary">

                  <span className="summary-label">
                    Appointment
                  </span>

                  <h4>{service.name}</h4>

                  <div>
                    <span>Barber</span>
                    <strong>{barber.name}</strong>
                  </div>

                  <div>
                    <span>Date</span>
                    <strong>{date}</strong>
                  </div>

                  <div>
                    <span>Time</span>
                    <strong>
                      {time.start} - {time.end}
                    </strong>
                  </div>

                  <div>
                    <span>Duration</span>
                    <strong>
                      {service.duration} mins
                    </strong>
                  </div>

                  <div className="booking-total">
                    <span>Total</span>
                    <strong>£{service.price}</strong>
                  </div>

                </div>

              </div>


              <div className="booking-actions">

                <button
                  className="booking-back"
                  onClick={() => setStep(3)}
                >
                  <i className="bi bi-arrow-left"></i>
                  Back
                </button>

                <button
                  className="booking-next booking-confirm"
                  disabled={bookingLoading}
                  onClick={confirmBooking}
                >

                  {bookingLoading
                    ? "Booking..."
                    : "Confirm Booking"}

                  {!bookingLoading && (
                    <i className="bi bi-check2"></i>
                  )}

                </button>

              </div>

            </div>

          )}


          {/* ================================================= */}
          {/* STEP 6 - CONFIRMATION */}
          {/* ================================================= */}

          {step === 5 && confirmation && (

            <div className="booking-confirmation booking-step-enter">

              <div className="confirmation-icon">
                <i className="bi bi-check-lg"></i>
              </div>

              <span className="confirmation-small">
                Appointment Confirmed
              </span>

              <h3>
                YOU'RE
                <br />
                BOOKED IN.
              </h3>

              <p>
                Your appointment has been added to
                {` ${confirmation.barber.name}'s `}
                calendar.
              </p>

              <div className="confirmation-card">

                <div>
                  <span>Booking Reference</span>
                  <strong>
                    {confirmation.bookingReference}
                  </strong>
                </div>

                <div>
                  <span>Service</span>
                  <strong>
                    {confirmation.service.name}
                  </strong>
                </div>

                <div>
                  <span>Barber</span>
                  <strong>
                    {confirmation.barber.name}
                  </strong>
                </div>

                <div>
                  <span>Date</span>
                  <strong>
                    {confirmation.date}
                  </strong>
                </div>

                <div>
                  <span>Time</span>
                  <strong>
                    {confirmation.start}
                    {" - "}
                    {confirmation.end}
                  </strong>
                </div>

              </div>

              <button
                className="booking-next"
                onClick={resetBooking}
              >
                Book Another
                <i className="bi bi-arrow-right"></i>
              </button>

            </div>

          )}

        </div>

      </div>

    </section>
  );
}

export default BookingSection;


