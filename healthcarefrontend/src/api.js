const BASE = "http://localhost:6001";

export async function fetchDoctors(search = "") {
  const url = new URL(`${BASE}/doctors`);
 
  if (search) url.searchParams.set("search", search);
  const res = await fetch(url.toString());
   console.log(res)
  if (!res.ok) throw new Error("Failed to fetch doctors");
  return res.json();
}

export async function fetchDoctorById(id) {
  const res = await fetch(`${BASE}/doctors/${id}`);
  if (!res.ok) throw new Error("Doctor not found");
  return res.json();
}

export async function bookAppointment(payload) {
  const res = await fetch(`${BASE}/appointments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(
      data.error ||
        (data.errors ? data.errors.map(e => e.msg).join(", ") : `Booking failed (${res.status})`)
    );
  }
  return data;
}
