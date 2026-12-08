"SubService", "Product", "Transfer" , "Website"

Faqs


GET
/api/faqs


Parameters
Cancel
Name	Description
language
string
(query)
language
entityType
string
(query)
entityType
entityId
string
(query)
entityId
isActive
boolean
(query)

--
search
string
(query)
search
pageNumber
integer($int32)
(query)
1
pageSize
integer($int32)
(query)
10
Execute
Clear
Responses
Curl

curl -X 'GET' \
  'https://touristtt.runasp.net/api/faqs?pageNumber=1&pageSize=10' \
  -H 'accept: */*' \
  -H 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1laWRlbnRpZmllciI6IjZlM2Y2NmVmLWExZmItNGQ3Ni1mNjg4LTA4ZGYzMWQ2ZDRmMCIsImh0dHA6Ly9zY2hlbWFzLnhtbHNvYXAub3JnL3dzLzIwMDUvMDUvaWRlbnRpdHkvY2xhaW1zL25hbWUiOiJzdXBlcmFkbWluIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvZW1haWxhZGRyZXNzIjoic3VwZXJhZG1pbkB0b3VyaXN0bWFya2V0LmNvbSIsImp0aSI6ImU0MWQ0OWRkLWUyNWUtNGVmYi1hY2JjLTAxNDE2MzU2MGE3YyIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IlN1cGVyQWRtaW4iLCJleHAiOjE3OTY3ODQ4MjAsImlzcyI6IlRvdXJpc3RNYXJrZXRBUEkiLCJhdWQiOiJUb3VyaXN0TWFya2V0Q2xpZW50In0.lro7o_zF9rPNuYgQIYPVEIPeG7ToW0_8ln2gajh6vv0'
Request URL
https://touristtt.runasp.net/api/faqs?pageNumber=1&pageSize=10
Server response
Code	Details
200	
Response body
Download
{
  "success": true,
  "isSuccess": true,
  "message": null,
  "data": {
    "items": [
      {
        "id": "2526b541-bfee-4552-a93b-2f3df35cc1c1",
        "entityType": "SubService",
        "entityId": "efbf0468-6178-499a-a47b-5ba3c1fd8fbe",
        "question": "string",
        "answer": "string",
        "isActive": true,
        "displayOrder": 1
      },
      {
        "id": "cf788c9d-304a-413e-b0d6-d3f366f4a2b7",
        "entityType": "",
        "entityId": "",
        "question": "What services do you offer ?",
        "answer": "We offer a wide range of services designed to make your experience on the Red Sea seamless and memorable. From hotel bookings and tourist activities to private and group excursions, we help you discover the best experiences the region has to offer. We also provide car rental services for convenient travel and real estate opportunities for those looking to invest or find their ideal property by the sea.",
        "isActive": true,
        "displayOrder": 1
      },
      {
        "id": "b55e26de-aa1d-41b9-8db3-245eed47ea3d",
        "entityType": "",
        "entityId": "",
        "question": "Can you help me find the right hotel ?",
        "answer": "Absolutely. Tell us your budget, preferred area and length of stay, and we will shortlist the options that fit — from beachfront resorts to boutique stays in the old town. Every booking includes delivery to your hotel, so anything you order reaches you directly.",
        "isActive": true,
        "displayOrder": 2
      },
      {
        "id": "c23d9e39-5034-4c69-a040-2a55e6f67b51",
        "entityType": "",
        "entityId": "",
        "question": "What is the difference between private and group excursions ?",
        "answer": "Private excursions are tailored to you alone, with a guide and vehicle at your disposal and the day paced entirely around your interests. Group excursions join a small shared party, which keeps the price lower and is a good way to meet other travellers.",
        "isActive": true,
        "displayOrder": 3
      },
      {
        "id": "307c0ec7-28ee-4100-8e23-11cdf5f7610d",
        "entityType": "",
        "entityId": "",
        "question": "Can I rent a car during my stay ?",
        "answer": "Yes. We rent cars by the day and by the week, with insurance and a full licence check included. Delivery and collection can be arranged at your hotel or the airport, and we can hand over a second driver free of charge.",
        "isActive": true,
        "displayOrder": 4
      },
      {
        "id": "d052b040-5950-4997-98c9-bfdaa1278976",
        "entityType": "",
        "entityId": "",
        "question": "Can I customize my travel experience ?",
        "answer": "That is the point. Build your own itinerary from our guided market tours, artisan craft workshops, culinary tastings and local transport, then add hotels, transfers and car hire. Our team will help you shape it into a trip that fits your dates and budget.",
        "isActive": true,
        "displayOrder": 5
      },
      {
        "id": "05cf0ac0-6c94-4579-956f-3d54488f5ff4",
        "entityType": "",
        "entityId": "",
        "question": "How do I book an excursion or activity ?",
        "answer": "You can book directly through our website by choosing your preferred date, party size, and optional add-ons. Once submitted, our team will confirm your booking instantly and send pickup details to your email and WhatsApp.",
        "isActive": true,
        "displayOrder": 6
      },
      {
        "id": "822aa40e-3ccf-4a2a-9d20-3d948a2db5f2",
        "entityType": "",
        "entityId": "",
        "question": "What is your cancellation and refund policy ?",
        "answer": "We offer flexible cancellation. You can cancel free of charge up to 24 hours before your scheduled excursion starts for a full 100% refund. In case of unexpected weather disruptions, we reschedule or refund immediately.",
        "isActive": true,
        "displayOrder": 7
      },
      {
        "id": "81eeb53b-d0cb-490a-b48e-ec47422bc1de",
        "entityType": "",
        "entityId": "",
        "question": "Are airport transfers included with hotel deliveries and tours ?",
        "answer": "Yes, we offer both private and shared airport transfers from Hurghada and Sharm El Sheikh international airports. You can bundle airport transfers with your excursion or hotel booking for maximum convenience.",
        "isActive": true,
        "displayOrder": 8
      },
      {
        "id": "d551b2fb-fb97-44b5-addd-cb55c9964b8e",
        "entityType": "",
        "entityId": "",
        "question": "What should I bring on desert safari excursions ?",
        "answer": "We recommend comfortable clothing, closed-toe walking shoes, sunglasses, sunscreen, and a scarf or arafat for dust protection. We provide helmets, goggles, and bottled drinking water throughout the tour.",
        "isActive": true,
        "displayOrder": 9
      }
    ],
    "pageNumber": 1,
    "pageSize": 10,
    "totalCount": 14,
    "totalPages": 2,
    "hasPreviousPage": false,
    "hasNextPage": true
  },
  "errors": null
}
Response headers
 content-type: application/json; charset=utf-8 
 date: Tue,08 Dec 2026 16:27:50 GMT 
 x-powered-by: ASP.NET 
Responses
Code	Description	Links
200	
OK

No links

POST
/api/faqs


Parameters
Try it out
No parameters

Request body

application/json
Example Value
Schema
{
  "entityType": "string",
  "entityId": "string",
  "question": {
    "en": "string",
    "ru": "string",
    "de": "string",
    "fr": "string"
  },
  "answer": {
    "en": "string",
    "ru": "string",
    "de": "string",
    "fr": "string"
  },
  "isActive": true,
  "displayOrder": 0
}
Responses
Code	Description	Links
200	
OK

No links

GET
/api/faqs/{id}


Parameters
Try it out
Name	Description
id *
string($uuid)
(path)
id
language
string
(query)
language
Responses
Code	Description	Links
200	
OK

No links

PUT
/api/faqs/{id}


Parameters
Try it out
Name	Description
id *
string($uuid)
(path)
id
Request body

application/json
Example Value
Schema
{
  "entityType": "string",
  "entityId": "string",
  "question": {
    "en": "string",
    "ru": "string",
    "de": "string",
    "fr": "string"
  },
  "answer": {
    "en": "string",
    "ru": "string",
    "de": "string",
    "fr": "string"
  },
  "isActive": true,
  "displayOrder": 0
}
Responses
Code	Description	Links
200	
OK

No links

DELETE
/api/faqs/{id}


Parameters
Try it out
Name	Description
id *
string($uuid)
(path)
id
Responses
Code	Description	Links
200	
OK

No links

PUT
/api/faqs/reorder


Parameters
Try it out
No parameters

Request body

application/json
Example Value
Schema
{
  "items": [
    {
      "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "displayOrder": 0
    }
  ]
}
Responses
Code	Description	Links
200	
OK