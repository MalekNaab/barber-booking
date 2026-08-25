import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import axios from "axios";


const API_URL =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.VITE_API_URL || "http://localhost:5000");


function Admin() {

  const navigate =
    useNavigate();

  const [
    bookings,
    setBookings,
  ] = useState([]);

  const [
    loading,
    setLoading,
  ] = useState(true);

  const [
    error,
    setError,
  ] = useState("");

  const [
    search,
    setSearch,
  ] = useState("");

  const [
    barberFilter,
    setBarberFilter,
  ] = useState("all");

  const [
    selectedBooking,
    setSelectedBooking,
  ] = useState(null);

  const [
    cancelling,
    setCancelling,
  ] = useState(false);


  const getToken =
    () =>
      sessionStorage.getItem(
        "adminToken"
      );


  const logout =
    () => {

      sessionStorage.removeItem(
        "adminToken"
      );

      navigate(
        "/admin/login"
      );
    };


  const authHeaders =
    () => ({
      Authorization:
        `Bearer ${getToken()}`,
    });


  const handleAuthError =
    (err) => {

      if (
        err.response?.status === 401 ||
        err.response?.status === 403
      ) {

        sessionStorage.removeItem(
          "adminToken"
        );

        navigate(
          "/admin/login"
        );

        return true;
      }

      return false;
    };


  const loadBookings =
    async () => {

      setLoading(true);
      setError("");


      try {

        const response =
          await axios.get(
            `${API_URL}/api/bookings`,
            {
              headers:
                authHeaders(),
            }
          );


        setBookings(
          response.data.bookings ||
          []
        );


      } catch (err) {

        console.error(err);


        if (
          handleAuthError(
            err
          )
        ) {
          return;
        }


        setError(
          err.response?.data?.message ||
          "Unable to load bookings."
        );


      } finally {

        setLoading(false);
      }
    };


  useEffect(() => {
    loadBookings();
  }, []);


  const cancelSelectedBooking =
    async () => {

      if (!selectedBooking) {
        return;
      }


      const confirmed =
        window.confirm(
          `Cancel booking ${selectedBooking.booking_reference}?`
        );


      if (!confirmed) {
        return;
      }


      setCancelling(true);
      setError("");


      try {

        await axios.patch(
          `${API_URL}/api/bookings/${selectedBooking.booking_reference}/cancel`,
          {},
          {
            headers:
              authHeaders(),
          }
        );


        await loadBookings();

        setSelectedBooking(
          null
        );


      } catch (err) {

        console.error(err);


        if (
          handleAuthError(
            err
          )
        ) {
          return;
        }


        setError(
          err.response?.data?.message ||
          "Unable to cancel booking."
        );


      } finally {

        setCancelling(false);
      }
    };


  const filteredBookings =
    useMemo(() => {

      return bookings.filter(
        (booking) => {

          const matchesBarber =
            barberFilter ===
              "all" ||
            booking.barber_id ===
              barberFilter;


          const query =
            search
              .trim()
              .toLowerCase();


          const matchesSearch =
            !query ||
            booking.customer_name
              ?.toLowerCase()
              .includes(query) ||
            booking.customer_email
              ?.toLowerCase()
              .includes(query) ||
            booking.booking_reference
              ?.toLowerCase()
              .includes(query) ||
            booking.service_name
              ?.toLowerCase()
              .includes(query);


          return (
            matchesBarber &&
            matchesSearch
          );
        }
      );

    }, [
      bookings,
      barberFilter,
      search,
    ]);


  const today =
    new Date()
      .toISOString()
      .split("T")[0];


  const confirmedBookings =
    bookings.filter(
      (booking) =>
        booking.status ===
        "confirmed"
    );


  const todayBookings =
    confirmedBookings.filter(
      (booking) =>
        booking.booking_date
          ?.slice(0, 10) ===
        today
    );


  const upcomingBookings =
    confirmedBookings.filter(
      (booking) =>
        booking.booking_date
          ?.slice(0, 10) >=
        today
    );


  const totalRevenue =
    confirmedBookings.reduce(
      (total, booking) =>
        total +
        Number(
          booking.service_price ||
          0
        ),
      0
    );


  const activeBarbers =
    new Set(
      confirmedBookings.map(
        (booking) =>
          booking.barber_id
      )
    ).size;


  return (
    <div className="admin-page">

      <header className="admin-header">

        <div className="admin-brand">

          <span className="admin-brand-main">
            THE FADE
          </span>

          <span className="admin-brand-sub">
            ADMIN
          </span>

        </div>


        <div className="admin-header-actions">

          <a
            href="/"
            className="admin-site-link"
          >
            View Website
            <i className="bi bi-arrow-up-right"></i>
          </a>


          <button
            className="admin-refresh"
            onClick={
              loadBookings
            }
          >
            <i className="bi bi-arrow-clockwise"></i>
            Refresh
          </button>


          <button
            className="admin-refresh"
            onClick={
              logout
            }
          >
            <i className="bi bi-box-arrow-right"></i>
            Logout
          </button>

        </div>

      </header>


      <main className="admin-main">

        <section className="admin-hero">

          <div>

            <div className="section-label">
              <span></span>
              Admin Dashboard
            </div>

            <h1>
              MANAGE YOUR
              <br />
              BOOKINGS.
            </h1>

          </div>


          <p>
            View appointments, customer
            details, barber schedules
            and booking activity.
          </p>

        </section>


        <section className="admin-stats">

          <article className="admin-stat-card">

            <span>Today</span>

            <strong>
              {todayBookings.length}
            </strong>

            <small>
              Appointments
            </small>

          </article>


          <article className="admin-stat-card">

            <span>Upcoming</span>

            <strong>
              {upcomingBookings.length}
            </strong>

            <small>
              Confirmed bookings
            </small>

          </article>


          <article className="admin-stat-card">

            <span>Revenue</span>

            <strong>
              {"\u00A3"}
              {totalRevenue.toFixed(0)}
            </strong>

            <small>
              Confirmed value
            </small>

          </article>


          <article className="admin-stat-card">

            <span>Barbers</span>

            <strong>
              {activeBarbers}
            </strong>

            <small>
              With bookings
            </small>

          </article>

        </section>


        <section className="admin-bookings-section">

          <div className="admin-table-header">

            <div>

              <span className="admin-section-small">
                Booking Management
              </span>

              <h2>
                BOOKINGS
              </h2>

            </div>


            <div className="admin-filters">

              <div className="admin-search">

                <i className="bi bi-search"></i>

                <input
                  type="text"
                  placeholder="Search bookings..."
                  value={search}
                  onChange={(e) =>
                    setSearch(
                      e.target.value
                    )
                  }
                />

              </div>


              <select
                value={barberFilter}
                onChange={(e) =>
                  setBarberFilter(
                    e.target.value
                  )
                }
              >

                <option value="all">
                  All Barbers
                </option>

                <option value="james">
                  James
                </option>

                <option value="liam">
                  Liam
                </option>

                <option value="mason">
                  Mason
                </option>

                <option value="ethan">
                  Ethan
                </option>

              </select>

            </div>

          </div>


          {error && (
            <div className="admin-error">
              {error}
            </div>
          )}


          <div className="admin-table-wrap">

            {loading ? (

              <div className="admin-empty">
                Loading bookings...
              </div>

            ) : filteredBookings.length === 0 ? (

              <div className="admin-empty">

                <i className="bi bi-calendar-x"></i>

                <span>
                  No bookings found.
                </span>

              </div>

            ) : (

              <table className="admin-table">

                <thead>

                  <tr>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Customer</th>
                    <th>Service</th>
                    <th>Barber</th>
                    <th>Price</th>
                    <th>Status</th>
                    <th></th>
                  </tr>

                </thead>


                <tbody>

                  {filteredBookings.map(
                    (booking) => (

                      <tr key={booking.id}>

                        <td>
                          {booking.booking_date
                            ?.slice(
                              0,
                              10
                            )}
                        </td>

                        <td>
                          {booking.start_time
                            ?.slice(
                              0,
                              5
                            )}
                        </td>

                        <td>

                          <div className="admin-customer">

                            <strong>
                              {
                                booking.customer_name
                              }
                            </strong>

                            <span>
                              {
                                booking.customer_email
                              }
                            </span>

                          </div>

                        </td>

                        <td>
                          {
                            booking.service_name
                          }
                        </td>

                        <td>
                          {
                            booking.barber_name
                          }
                        </td>

                        <td>
                          {"\u00A3"}
                          {Number(
                            booking.service_price
                          ).toFixed(0)}
                        </td>

                        <td>

                          <span
                            className={`admin-status admin-status-${booking.status}`}
                          >
                            {
                              booking.status
                            }
                          </span>

                        </td>

                        <td>

                          <button
                            className="admin-view-button"
                            onClick={() =>
                              setSelectedBooking(
                                booking
                              )
                            }
                          >
                            View
                          </button>

                        </td>

                      </tr>

                    )
                  )}

                </tbody>

              </table>

            )}

          </div>

        </section>

      </main>


      {selectedBooking && (

        <div
          className="admin-modal-overlay"
          onClick={() =>
            setSelectedBooking(
              null
            )
          }
        >

          <div
            className="admin-modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <button
              className="admin-modal-close"
              onClick={() =>
                setSelectedBooking(
                  null
                )
              }
            >
              <i className="bi bi-x-lg"></i>
            </button>


            <span className="admin-section-small">
              Booking Details
            </span>

            <h3>
              {
                selectedBooking.booking_reference
              }
            </h3>


            <div className="admin-modal-grid">

              <div>
                <span>Customer</span>
                <strong>
                  {
                    selectedBooking.customer_name
                  }
                </strong>
              </div>

              <div>
                <span>Email</span>
                <strong>
                  {
                    selectedBooking.customer_email
                  }
                </strong>
              </div>

              <div>
                <span>Phone</span>
                <strong>
                  {
                    selectedBooking.customer_phone
                  }
                </strong>
              </div>

              <div>
                <span>Barber</span>
                <strong>
                  {
                    selectedBooking.barber_name
                  }
                </strong>
              </div>

              <div>
                <span>Service</span>
                <strong>
                  {
                    selectedBooking.service_name
                  }
                </strong>
              </div>

              <div>
                <span>Price</span>
                <strong>
                  {"\u00A3"}
                  {Number(
                    selectedBooking.service_price
                  ).toFixed(2)}
                </strong>
              </div>

              <div>
                <span>Date</span>
                <strong>
                  {
                    selectedBooking.booking_date
                      ?.slice(
                        0,
                        10
                      )
                  }
                </strong>
              </div>

              <div>
                <span>Time</span>
                <strong>
                  {
                    selectedBooking.start_time
                      ?.slice(
                        0,
                        5
                      )
                  }
                  {" - "}
                  {
                    selectedBooking.end_time
                      ?.slice(
                        0,
                        5
                      )
                  }
                </strong>
              </div>

              <div>
                <span>Status</span>
                <strong>
                  {
                    selectedBooking.status
                  }
                </strong>
              </div>

            </div>


            {selectedBooking.status ===
              "confirmed" && (

              <button
                className="admin-cancel-button"
                disabled={
                  cancelling
                }
                onClick={
                  cancelSelectedBooking
                }
              >

                {cancelling
                  ? "Cancelling..."
                  : "Cancel Booking"}

                {!cancelling && (
                  <i className="bi bi-x-circle"></i>
                )}

              </button>

            )}

          </div>

        </div>

      )}

    </div>
  );
}


export default Admin;

