from fastapi.testclient import TestClient

BOOKING = {
    "kind": "tour",
    "itemSlug": "gobi-desert-expedition",
    "itemTitle": "Gobi Desert Expedition",
    "departureId": "gde-2027-06",
    "partnerSlug": "steppeum-tour",
    "startDate": "2027-06-15",
    "endDate": "2027-06-22",
    "adults": 2,
    "children": 0,
    "details": {"room": "twin"},
    "fullName": "Yuki Tanaka",
    "email": "yuki@example.com",
    "country": "Japan",
    "locale": "ja",
    "currency": "JPY",
    "consent": True,
}

PARTNER = {
    "businessName": "Khuvsgul Lakeside Camp",
    "category": "ger_camp",
    "region": "Khuvsgul Province",
    "contactName": "Bat-Erdene",
    "email": "camp@example.com",
    "languages": ["mn", "en"],
    "description": "Twelve gers on the western shore of Khuvsgul, open June to September.",
    "consent": True,
}


def test_booking_request_is_stored_as_requested(customer: TestClient, admin: TestClient) -> None:
    response = customer.post("/api/booking-requests", json=BOOKING)
    assert response.status_code == 201, response.text
    body = response.json()
    assert body["reference"].startswith("DTR-")
    # A request never comes back confirmed: staff confirm it by hand.
    assert body["status"] == "requested"

    rows = admin.get("/api/admin/booking-requests").json()
    assert len(rows) == 1
    assert rows[0]["itemSlug"] == "gobi-desert-expedition"
    assert rows[0]["currency"] == "JPY"
    assert admin.get("/api/admin/summary").json()["newBookingRequests"] == 1

    updated = admin.patch(f"/api/admin/booking-requests/{rows[0]['id']}", json={"status": "confirmed"})
    assert updated.status_code == 200
    assert updated.json()["status"] == "confirmed"
    assert admin.get("/api/admin/summary").json()["newBookingRequests"] == 0


def test_booking_request_validation(customer: TestClient) -> None:
    assert customer.post("/api/booking-requests", json={**BOOKING, "consent": False}).status_code == 422
    assert customer.post("/api/booking-requests", json={**BOOKING, "endDate": "2027-06-01"}).status_code == 422
    enquiry = {**BOOKING, "kind": "enquiry", "message": None}
    assert customer.post("/api/booking-requests", json=enquiry).status_code == 422
    assert customer.post("/api/booking-requests", json={**BOOKING, "itemSlug": "Bad Slug!"}).status_code == 422


def test_partner_application_flow(customer: TestClient, admin: TestClient) -> None:
    response = customer.post("/api/partner-applications", json=PARTNER)
    assert response.status_code == 201, response.text
    assert response.json()["reference"].startswith("DTP-")
    rows = admin.get("/api/admin/partner-applications").json()
    assert rows[0]["businessName"] == "Khuvsgul Lakeside Camp"
    assert rows[0]["status"] == "new"
    assert admin.get("/api/admin/summary").json()["newPartnerApplications"] == 1
    patched = admin.patch(f"/api/admin/partner-applications/{rows[0]['id']}", json={"status": "reviewing"})
    assert patched.json()["status"] == "reviewing"


def test_staff_endpoints_require_a_session(customer: TestClient) -> None:
    assert customer.get("/api/admin/booking-requests").status_code == 401
    assert customer.get("/api/admin/partner-applications").status_code == 401


def test_inventory_lists_customer_chosen_dates(customer: TestClient, admin: TestClient) -> None:
    """No fixed departures: Inventory shows the dates customers asked for, soonest first, no contact details."""
    late = {**BOOKING, "departureId": None, "startDate": "2027-09-01", "endDate": "2027-09-08", "email": "a@example.com"}
    soon = {**BOOKING, "departureId": None, "startDate": "2027-05-03", "endDate": "2027-05-10", "adults": 3, "email": "b@example.com"}
    for body in (late, soon):
        assert customer.post("/api/booking-requests", json=body).status_code == 201
    rows = admin.get("/api/admin/inventory").json()["requests"]
    assert [r["start"] for r in rows] == ["2027-05-03", "2027-09-01"]
    assert rows[0]["tourTitle"] == "Gobi Desert Expedition" and rows[0]["travellers"] == 3 and rows[0]["status"] == "requested"
    assert "email" not in rows[0] and "fullName" not in rows[0]
    assert TestClient(customer.app).get("/api/admin/inventory").status_code == 401


def test_art_order_request(customer: TestClient, admin: TestClient) -> None:
    """A painting to order is a quote request: stored as kind "art", visible to staff, nothing charged."""
    art = {"kind": "art", "itemSlug": "singing-dunes", "itemTitle": "Painting: The singing dunes of Khongoryn Els",
           "details": {"size": "Medium (about 50 × 70 cm)"}, "fullName": "Ana Silva", "email": "ana@example.com",
           "country": "Portugal", "consent": True}
    r = customer.post("/api/booking-requests", json=art)
    assert r.status_code == 201 and r.json()["status"] == "requested"
    rows = admin.get("/api/admin/booking-requests", params={"kind": "art"}).json()
    assert len(rows) == 1 and rows[0]["itemTitle"].startswith("Painting:") and rows[0]["details"]["size"].startswith("Medium")
    # Own idea with no scene needs a description.
    assert customer.post("/api/booking-requests", json={**art, "itemSlug": None, "message": None}).status_code == 422
    assert customer.post("/api/booking-requests", json={**art, "itemSlug": None, "message": "Our ger in winter"}).status_code == 201


def test_rental_request(customer: TestClient, admin: TestClient) -> None:
    """A self-drive rental is a request: kind "rental", needs a vehicle and both dates, nothing charged."""
    rent = {"kind": "rental", "itemSlug": "land-cruiser", "itemTitle": "Rental: Land Cruiser",
            "startDate": "2027-07-01", "endDate": "2027-07-10", "adults": 3,
            "details": {"pickup": "Garage in Gachuurt", "extras": "Tent, Cooker"},
            "fullName": "Ana Silva", "email": "ana@example.com", "consent": True}
    r = customer.post("/api/booking-requests", json=rent)
    assert r.status_code == 201 and r.json()["status"] == "requested"
    rows = admin.get("/api/admin/booking-requests", params={"kind": "rental"}).json()
    assert len(rows) == 1 and rows[0]["details"]["pickup"] == "Garage in Gachuurt"
    assert customer.post("/api/booking-requests", json={**rent, "endDate": None}).status_code == 422
    assert customer.post("/api/booking-requests", json={**rent, "itemSlug": None}).status_code == 422
    assert customer.post("/api/booking-requests", json={**rent, "endDate": "2027-06-01"}).status_code == 422
