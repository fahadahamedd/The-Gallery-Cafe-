/* ==========================================================================
   THE GALLERY CAFE — DEMO MODE SAMPLE DATA (FRONTEND DEMONSTRATION ONLY)
   Clearly labeled sample records for Admin, Staff, and Guest Portal demos.
   No real customer data, passwords, or database credentials are stored here.
   ========================================================================== */

window.TGC_DEMO_SEED = {
  orders: [
    {
      id: 1041,
      username: "Demo Guest (Amaya)",
      food: "Grand Seafood Platter",
      quantity: 1,
      table_number: 7,
      delivery_estimated_time: "19:30",
      parking_slot: 2,
      status: "accepted",
      total: 4850,
      createdAt: "Sample Record"
    },
    {
      id: 1042,
      username: "Demo Guest (Dilan)",
      food: "Signature Chicken Kottu",
      quantity: 2,
      table_number: 12,
      delivery_estimated_time: "20:00",
      parking_slot: null,
      status: "pending",
      total: 2900,
      createdAt: "Sample Record"
    },
    {
      id: 1043,
      username: "Demo Guest (Elena)",
      food: "Table Reservation (Garden Courtyard - 4 Guests)",
      quantity: 4,
      table_number: 4,
      delivery_estimated_time: "19:30",
      parking_slot: 5,
      status: "accepted",
      total: 0,
      createdAt: "Sample Record"
    },
    {
      id: 1044,
      username: "Demo Guest (Kasun)",
      food: "Wagyu Beef Burger & Reserve Coffee",
      quantity: 2,
      table_number: null,
      delivery_estimated_time: "20:30",
      parking_slot: null,
      status: "pending",
      total: 3100,
      createdAt: "Sample Record"
    }
  ],
  users: [
    { id: 1, username: "demo_admin", email: "admin@example.com", usertype: "Admin", note: "Sample Admin Account" },
    { id: 2, username: "demo_staff", email: "staff@example.com", usertype: "Staff", note: "Sample Staff Account" },
    { id: 3, username: "demo_guest_amaya", email: "amaya@example.com", usertype: "Customer", note: "Sample Guest Account" },
    { id: 4, username: "demo_guest_dilan", email: "dilan@example.com", usertype: "Customer", note: "Sample Guest Account" }
  ],
  parkingSlots: [
    { slot: 2, username: "Demo Guest (Amaya)", note: "Sample Reservation" },
    { slot: 5, username: "Demo Guest (Elena)", note: "Sample Reservation" },
    { slot: 8, username: "VIP Valet Hold", note: "Sample Reservation" }
  ]
};
