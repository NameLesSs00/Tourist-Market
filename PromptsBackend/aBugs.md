What to Send Your Backend Developer

You can copy and paste this directly:

1. Missing bookingReference in Site Services Booking Responses & DTOs

The 4 public endpoints exist in Swagger:
GET /api/services/bookings/real-estate/public/{bookingReference}
GET /api/services/bookings/tourist-service/public/{bookingReference}
GET /api/services/bookings/car-rental/public/{bookingReference}
GET /api/services/bookings/vip-hurghada/public/{bookingReference}
However, POST /api/services/bookings/{type} and GET /api/services/bookings/{type}/{id} do not return a bookingReference field in their response DTOs (only id, pdfUrl, etc.), and calling /public/{id} with the booking GUID returns 404.
Fix needed: Generate and return bookingReference (e.g. RST-..., CAR-..., TRS-..., VIP-...) on create and get responses for all 4 service booking DTOs — just like Group (GRP-), Private (PVT-), and Products (PRD-) — and make sure the 4 /public/{bookingReference} endpoints resolve those references.

2. Missing phoneNumber field on Site Services Booking DTOs (Minor)

CreateRealEstateBookingDto, CreateCarRentalBookingDto, CreateTouristServiceBookingDto, and CreateVipHurghadaBookingDto accept email / emailAddress, but don't have a phoneNumber property (right now the frontend preserves it inside note). Adding phoneNumber to those 4 DTOs and responses would make it cleaner in the admin dashboard and booking lookup ticket.
---




another bug 

Please add isActive (bool) to the response DTOs for GET /api/admin/excursions/group, GET /api/admin/excursions/{id}, GET /api/admin/excursions/private, and GET /api/private-excursions/{id} (and ensure public GET /api/private-excursions only returns isActive == true items).

