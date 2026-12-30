News


GET
/api/v1/news

Parameters
Cancel
Name	Description
language
string
(query)
language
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
  'https://touristtt.runasp.net/api/v1/news?pageNumber=1&pageSize=10' \
  -H 'accept: */*'
Request URL
https://touristtt.runasp.net/api/v1/news?pageNumber=1&pageSize=10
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
        "id": 2,
        "description": "string1",
        "displayOrder": 1,
        "createdAt": "2026-12-29T11:23:37.5827034",
        "updatedAt": "2026-12-29T11:23:57.7609609"
      },
      {
        "id": 1,
        "description": "string1",
        "displayOrder": 2,
        "createdAt": "2026-12-29T11:23:29.2083753",
        "updatedAt": "2026-12-29T11:23:57.6738524"
      }
    ],
    "pageNumber": 1,
    "pageSize": 10,
    "totalCount": 2,
    "totalPages": 1,
    "hasPreviousPage": false,
    "hasNextPage": false
  },
  "errors": null
}
Response headers
 content-type: application/json; charset=utf-8 
 date: Wed,30 Dec 2026 09:02:34 GMT 
 x-powered-by: ASP.NET 
Responses
Code	Description	Links
200	
OK

No links

POST
/api/v1/news


Parameters
Cancel
Reset
Name	Description
language
string
(query)
language
Request body

application/json
{
  "description": {
    "en": "test very long description test very long description test very long description ",
    "ru": "test very long description test1",
    "de": "test very long description test2",
    "fr": "test very long description test3"
  },
  "displayOrder": 3
}
Execute
Clear
Responses
Curl

curl -X 'POST' \
  'https://touristtt.runasp.net/api/v1/news' \
  -H 'accept: */*' \
  -H 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1laWRlbnRpZmllciI6IjZlM2Y2NmVmLWExZmItNGQ3Ni1mNjg4LTA4ZGYzMWQ2ZDRmMCIsImh0dHA6Ly9zY2hlbWFzLnhtbHNvYXAub3JnL3dzLzIwMDUvMDUvaWRlbnRpdHkvY2xhaW1zL25hbWUiOiJzdXBlcmFkbWluIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvZW1haWxhZGRyZXNzIjoic3VwZXJhZG1pbkB0b3VyaXN0bWFya2V0LmNvbSIsImp0aSI6IjI1ZWMyYjA5LWRhMDAtNDZhZi1hN2M0LTU3MzBhMzg5NDc2NCIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IlN1cGVyQWRtaW4iLCJleHAiOjE3OTg2NjQzNzgsImlzcyI6IlRvdXJpc3RNYXJrZXRBUEkiLCJhdWQiOiJUb3VyaXN0TWFya2V0Q2xpZW50In0.906ZSI1ftON1Jdf8wjvqus7Wzc0hARFn8A64GN-bhVE' \
  -H 'Content-Type: application/json' \
  -d '{
  "description": {
    "en": "test very long description test very long description test very long description ",
    "ru": "test very long description test1",
    "de": "test very long description test2",
    "fr": "test very long description test3"
  },
  "displayOrder": 3
}'
Request URL
https://touristtt.runasp.net/api/v1/news
Server response
Code	Details
201
Undocumented
Response body
Download
{
  "success": true,
  "isSuccess": true,
  "message": "News created successfully.",
  "data": {
    "id": 3,
    "description": "test very long description test very long description test very long description",
    "displayOrder": 3,
    "createdAt": "2026-12-30T09:04:42.3862323",
    "updatedAt": null
  },
  "errors": null
}
Response headers
 access-control-allow-origin: * 
 content-type: application/json; charset=utf-8 
 date: Wed,30 Dec 2026 09:04:42 GMT 
 location: https://touristtt.runasp.net/api/v1/news/3 
 x-powered-by: ASP.NET 
Responses
Code	Description	Links
200	
OK

No links

GET
/api/v1/news/{id}

Parameters
Cancel
Name	Description
id *
integer($int32)
(path)
3
language
string
(query)
language
Execute
Clear
Responses
Curl

curl -X 'GET' \
  'https://touristtt.runasp.net/api/v1/news/3' \
  -H 'accept: */*'
Request URL
https://touristtt.runasp.net/api/v1/news/3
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
    "id": 3,
    "description": "test very long description test very long description test very long description",
    "displayOrder": 3,
    "createdAt": "2026-12-30T09:04:42.3862323",
    "updatedAt": null
  },
  "errors": null
}
Response headers
 content-type: application/json; charset=utf-8 
 date: Wed,30 Dec 2026 09:04:50 GMT 
 x-powered-by: ASP.NET 
Responses
Code	Description	Links
200	
OK

No links

PUT
/api/v1/news/{id}


Parameters
Try it out
Name	Description
id *
integer($int32)
(path)
id
language
string
(query)
language
Request body

application/json
Example Value
Schema
{
  "description": {
    "en": "string",
    "ru": "string",
    "de": "string",
    "fr": "string"
  }
}
Responses
Code	Description	Links
200	
OK

No links

DELETE
/api/v1/news/{id}


Parameters
Cancel
Name	Description
id *
integer($int32)
(path)
1
Execute
Clear
Responses
Curl

curl -X 'DELETE' \
  'https://touristtt.runasp.net/api/v1/news/1' \
  -H 'accept: */*' \
  -H 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1laWRlbnRpZmllciI6IjZlM2Y2NmVmLWExZmItNGQ3Ni1mNjg4LTA4ZGYzMWQ2ZDRmMCIsImh0dHA6Ly9zY2hlbWFzLnhtbHNvYXAub3JnL3dzLzIwMDUvMDUvaWRlbnRpdHkvY2xhaW1zL25hbWUiOiJzdXBlcmFkbWluIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvZW1haWxhZGRyZXNzIjoic3VwZXJhZG1pbkB0b3VyaXN0bWFya2V0LmNvbSIsImp0aSI6IjI1ZWMyYjA5LWRhMDAtNDZhZi1hN2M0LTU3MzBhMzg5NDc2NCIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IlN1cGVyQWRtaW4iLCJleHAiOjE3OTg2NjQzNzgsImlzcyI6IlRvdXJpc3RNYXJrZXRBUEkiLCJhdWQiOiJUb3VyaXN0TWFya2V0Q2xpZW50In0.906ZSI1ftON1Jdf8wjvqus7Wzc0hARFn8A64GN-bhVE'
Request URL
https://touristtt.runasp.net/api/v1/news/1
Server response
Code	Details
200	
Response body
Download
{
  "success": true,
  "isSuccess": true,
  "message": "News deleted successfully.",
  "data": null,
  "errors": null
}
Response headers
 access-control-allow-origin: * 
 content-type: application/json; charset=utf-8 
 date: Wed,30 Dec 2026 09:36:00 GMT 
 x-powered-by: ASP.NET 
Responses
Code	Description	Links
200	
OK

No links

PATCH
/api/v1/news/{id}/reorder


Parameters
Cancel
Reset
Name	Description
id *
integer($int32)
(path)
2
Request body

application/json
{
  "newDisplayOrder": 1
}
Execute
Clear
Responses
Curl

curl -X 'PATCH' \
  'https://touristtt.runasp.net/api/v1/news/2/reorder' \
  -H 'accept: */*' \
  -H 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1laWRlbnRpZmllciI6IjZlM2Y2NmVmLWExZmItNGQ3Ni1mNjg4LTA4ZGYzMWQ2ZDRmMCIsImh0dHA6Ly9zY2hlbWFzLnhtbHNvYXAub3JnL3dzLzIwMDUvMDUvaWRlbnRpdHkvY2xhaW1zL25hbWUiOiJzdXBlcmFkbWluIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvZW1haWxhZGRyZXNzIjoic3VwZXJhZG1pbkB0b3VyaXN0bWFya2V0LmNvbSIsImp0aSI6IjI1ZWMyYjA5LWRhMDAtNDZhZi1hN2M0LTU3MzBhMzg5NDc2NCIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IlN1cGVyQWRtaW4iLCJleHAiOjE3OTg2NjQzNzgsImlzcyI6IlRvdXJpc3RNYXJrZXRBUEkiLCJhdWQiOiJUb3VyaXN0TWFya2V0Q2xpZW50In0.906ZSI1ftON1Jdf8wjvqus7Wzc0hARFn8A64GN-bhVE' \
  -H 'Content-Type: application/json' \
  -d '{
  "newDisplayOrder": 1
}'
Request URL
https://touristtt.runasp.net/api/v1/news/2/reorder
Server response
Code	Details
200	
Response body
Download
{
  "id": "2",
  "oldDisplayOrder": 1,
  "newDisplayOrder": 1,
  "swappedWithId": null,
  "success": true
}
Response headers
 access-control-allow-origin: * 
 content-type: application/json; charset=utf-8 
 date: Wed,30 Dec 2026 09:36:30 GMT 
 x-powered-by: ASP.NET 
Responses
Code	Description	Links
200	
OK