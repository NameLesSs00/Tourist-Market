GET
/api/private-excursions


Parameters
Cancel
Name	Description
categoryId
string($uuid)
(query)
categoryId
lang
string
(query)
lang
currency
string
(query)
USD
page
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
  'https://touristtt.runasp.net/api/private-excursions?currency=USD&page=1&pageSize=10' \
  -H 'accept: */*' \
  -H 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1laWRlbnRpZmllciI6IjZlM2Y2NmVmLWExZmItNGQ3Ni1mNjg4LTA4ZGYzMWQ2ZDRmMCIsImh0dHA6Ly9zY2hlbWFzLnhtbHNvYXAub3JnL3dzLzIwMDUvMDUvaWRlbnRpdHkvY2xhaW1zL25hbWUiOiJzdXBlcmFkbWluIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvZW1haWxhZGRyZXNzIjoic3VwZXJhZG1pbkB0b3VyaXN0bWFya2V0LmNvbSIsImp0aSI6ImU0MWQ0OWRkLWUyNWUtNGVmYi1hY2JjLTAxNDE2MzU2MGE3YyIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IlN1cGVyQWRtaW4iLCJleHAiOjE3OTY3ODQ4MjAsImlzcyI6IlRvdXJpc3RNYXJrZXRBUEkiLCJhdWQiOiJUb3VyaXN0TWFya2V0Q2xpZW50In0.lro7o_zF9rPNuYgQIYPVEIPeG7ToW0_8ln2gajh6vv0'
Request URL
https://touristtt.runasp.net/api/private-excursions?currency=USD&page=1&pageSize=10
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
        "id": "6f96e0c4-2ca5-47b1-bfe7-4339e8d98c25",
        "slug": "private-1-day-trip-to-cairo",
        "title": "PRIVATE 1-DAY TRIP TO CAIRO",
        "subtitle": "Cairo Private Day Tour from Hurghada — Timeless Wonders Await",
        "shortDescription": "Explore the ancient and modern wonders of Egypt on a private one-day trip to Cairo.",
        "excursionType": "PRIVATE HISTORICAL TRIPS",
        "durationHours": 19,
        "stars": "5",
        "maxAttractions": 10,
        "maxParticipants": null,
        "primaryImageUrl": "/uploads/executions/f66e270aa2a84420a82ad6261145d58c.webp",
        "heroImageUrl": "/uploads/excursions/hero/0d87b0ad2f79442db8544cffba1ab8a8.webp",
        "isFeatured": false,
        "rating": 5,
        "averageReviewRate": 0,
        "category": {
          "id": "b2258b31-35db-4a1d-b57e-0d7ac43b15a7",
          "categoryTitle": "Private Historical Trips"
        },
        "price": null
      },

      GET
/api/admin/excursions/group


Parameters
Cancel
Name	Description
categoryId
string($uuid)
(query)
categoryId
lang
string
(query)
lang
currency
string
(query)
USD
page
integer($int32)
(query)
1
pageSize
integer($int32)
(query)
10
isActive
boolean
(query)

--
Execute
Clear
Responses
Curl

curl -X 'GET' \
  'https://touristtt.runasp.net/api/admin/excursions/group?currency=USD&page=1&pageSize=10' \
  -H 'accept: */*' \
  -H 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1laWRlbnRpZmllciI6IjZlM2Y2NmVmLWExZmItNGQ3Ni1mNjg4LTA4ZGYzMWQ2ZDRmMCIsImh0dHA6Ly9zY2hlbWFzLnhtbHNvYXAub3JnL3dzLzIwMDUvMDUvaWRlbnRpdHkvY2xhaW1zL25hbWUiOiJzdXBlcmFkbWluIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvZW1haWxhZGRyZXNzIjoic3VwZXJhZG1pbkB0b3VyaXN0bWFya2V0LmNvbSIsImp0aSI6ImU0MWQ0OWRkLWUyNWUtNGVmYi1hY2JjLTAxNDE2MzU2MGE3YyIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IlN1cGVyQWRtaW4iLCJleHAiOjE3OTY3ODQ4MjAsImlzcyI6IlRvdXJpc3RNYXJrZXRBUEkiLCJhdWQiOiJUb3VyaXN0TWFya2V0Q2xpZW50In0.lro7o_zF9rPNuYgQIYPVEIPeG7ToW0_8ln2gajh6vv0'
Request URL
https://touristtt.runasp.net/api/admin/excursions/group?currency=USD&page=1&pageSize=10
Server response
Code	Details
200	
Response body
Download
{
  "items": [
    {
      "id": "197de241-cf4c-4bcc-98bc-6b11ecaa968d",
      "slug": "the-open-water-course-3-4-days",
      "title": "THE OPEN WATER COURSE (3-4 days)",
      "subtitle": "The open water diving course is the most popular diving course in the world. Throughout the course, participants will learn the fundamentals of scuba diving, including diving equipment and techniques, through theory sessions, confined water lessons, and open water practice sessions.",
      "shortDescription": "The open water diving course is the most popular diving course in the world.",
      "excursionType": "DIVING COURSES",
      "durationHours": 32,
      "stars": "5",
      "maxAttractions": 0,
      "maxParticipants": null,
      "primaryImageUrl": "/uploads/executions/88a5ff3427a5468b8d18b86722a73424.webp",
      "heroImageUrl": "/uploads/excursions/hero/94bac891b62a402d9daf19f542cbed0f.webp",
      "isFeatured": true,
      "rating": 5,
      "averageReviewRate": 5,
      "category": {
        "id": "83478af6-84ec-4fef-afa7-098d74739370",
        "categoryTitle": "Diving & Water Sports"
      },
      "price": {
        "currencyCode": "USD",
        "adultPrice": 350,
        "childPrice": 350,
        "infantPrice": 350
      }
    },
    {
      "id": "c9f91c89-4356-4632-a1e0-03292b4d24ef",
      "slug": "swimming-with-dolphins",
      "title": "SWIMMING WITH DOLPHINS (5 MINUTES)",
      "subtitle": "Looking for an exotic experience during your holiday in Egypt?",
      "shortDescription": "Looking for an exotic experience during your holiday in Egypt?",
      "excursionType": "FUN TRIPS",
      "durationHours": 2,
      "stars": "5",
      "maxAttractions": 0,
      "maxParticipants": null,
      "primaryImageUrl": "/uploads/executions/57cedcc733ed4e1ebec0c69b6622e092.webp",
      "heroImageUrl": "/uploads/excursions/hero/843e5362f36240c7ae1f9c35bf067a57.webp",
      "isFeatured": true,
      "rating": 5,
      "averageReviewRate": 0,
      "category": {
        "id": "5e1844a7-c7b0-4e92-8b41-983eabeb220f",
        "categoryTitle": "Fun Trips"
      },
      "price": {
        "currencyCode": "USD",
        "adultPrice": 50,
        "childPrice": 50,
        "infantPrice": 0
      }
    },

    Products


GET
/api/products


Parameters
Cancel
Name	Description
search
string
(query)
search
subCategoryId
integer($int32)
(query)
subCategoryId
minPrice
number($double)
(query)
minPrice
maxPrice
number($double)
(query)
maxPrice
sortBy
string
(query)
sortBy
language
string
(query)
language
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
  'https://touristtt.runasp.net/api/products?pageNumber=1&pageSize=10' \
  -H 'accept: */*' \
  -H 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1laWRlbnRpZmllciI6IjZlM2Y2NmVmLWExZmItNGQ3Ni1mNjg4LTA4ZGYzMWQ2ZDRmMCIsImh0dHA6Ly9zY2hlbWFzLnhtbHNvYXAub3JnL3dzLzIwMDUvMDUvaWRlbnRpdHkvY2xhaW1zL25hbWUiOiJzdXBlcmFkbWluIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvZW1haWxhZGRyZXNzIjoic3VwZXJhZG1pbkB0b3VyaXN0bWFya2V0LmNvbSIsImp0aSI6ImU0MWQ0OWRkLWUyNWUtNGVmYi1hY2JjLTAxNDE2MzU2MGE3YyIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IlN1cGVyQWRtaW4iLCJleHAiOjE3OTY3ODQ4MjAsImlzcyI6IlRvdXJpc3RNYXJrZXRBUEkiLCJhdWQiOiJUb3VyaXN0TWFya2V0Q2xpZW50In0.lro7o_zF9rPNuYgQIYPVEIPeG7ToW0_8ln2gajh6vv0'
Request URL
https://touristtt.runasp.net/api/products?pageNumber=1&pageSize=10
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
        "id": 311,
        "title": "1,2,3 Cold & Flu Tablet",
        "subTitle": "Get Back on Your Feet with 123!",
        "price": 2,
        "priceFor": "Packet",
        "subCategoryId": 18,
        "averageReviewRate": 0,
        "images": [
          {
            "id": 618,
            "imageUrl": "/uploads/products/6ce72e1abee84ba3bfdcf67f60276a36.webp",
            "displayOrder": 1,
            "productId": 311
          },
          {
            "id": 619,
            "imageUrl": "/uploads/products/6122b04d905743f88ec836b7e0f770ba.webp",
            "displayOrder": 2,
            "productId": 311
          }
        ],
        "keys": [
          {
            "id": 1500,
            "name": "Get Back on Your Feet with 123!",
            "displayOrder": 1,
            "values": [
              {
                "id": 3513,
                "value": "Don't let cold and flu symptoms slow you down. 123 provides fast and effective relief from nasal congestion, fever, and body aches. Its powerful triple-action formula works quickly so you can enjoy your day without discomfort. The trusted choice for a speedy recovery!",
                "displayOrder": 1
              },
              {
                "id": 3514,
                "value": "This is for informational purposes only. For medical advice or diagnosis, consult a professional.",
                "displayOrder": 2
              }
            ]
          },
          