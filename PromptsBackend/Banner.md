Banners


GET
/api/v1/banners
Get paginated banners ordered by DisplayOrder ASC. Public callers receive active banners only; Admin/SuperAdmin callers may filter by isActive or omit it to retrieve all banners.

Parameters
Try it out
Name	Description
language
string
(query)
language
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
Default value : 1

1
pageSize
integer($int32)
(query)
Default value : 10

10
Responses
Code	Description	Links
200	
OK

Media type

text/plain
Controls Accept header.
Example Value
Schema
{
  "success": true,
  "isSuccess": true,
  "message": "string",
  "data": {
    "items": [
      {
        "id": 0,
        "name": "string",
        "description": "string",
        "duration": 5,
        "isActive": true,
        "displayOrder": 0,
        "createdAt": "2026-12-30T10:48:25.721Z",
        "updatedAt": "2026-12-30T10:48:25.721Z",
        "images": [
          {
            "id": 0,
            "bannerId": 0,
            "imageUrl": "string",
            "displayOrder": 0
          }
        ]
      }
    ],
    "pageNumber": 0,
    "pageSize": 0,
    "totalCount": 0,
    "totalPages": 0,
    "hasPreviousPage": true,
    "hasNextPage": true
  },
  "errors": [
    "string"
  ]
}
No links
400	
Bad Request

Media type

text/plain
Example Value
Schema
{
  "success": true,
  "isSuccess": true,
  "message": "string",
  "data": "string",
  "errors": [
    "string"
  ]
}
No links

POST
/api/v1/banners
Create a new banner (metadata only; images are uploaded separately). Defaults IsActive to true.


Parameters
Try it out
Name	Description
language
string
(query)
language
Request body

application/json
Example Value
Schema
{
  "name": {
    "en": "string",
    "ru": "string",
    "de": "string",
    "fr": "string"
  },
  "description": {
    "en": "string",
    "ru": "string",
    "de": "string",
    "fr": "string"
  },
  "duration": 5,
  "displayOrder": 0
}
Responses
Code	Description	Links
201	
Created

Media type

text/plain
Controls Accept header.
Example Value
Schema
{
  "success": true,
  "isSuccess": true,
  "message": "string",
  "data": {
    "id": 0,
    "name": "string",
    "description": "string",
    "duration": 5,
    "isActive": true,
    "displayOrder": 0,
    "createdAt": "2026-12-30T10:48:25.727Z",
    "updatedAt": "2026-12-30T10:48:25.727Z",
    "images": [
      {
        "id": 0,
        "bannerId": 0,
        "imageUrl": "string",
        "displayOrder": 0
      }
    ]
  },
  "errors": [
    "string"
  ]
}
No links
400	
Bad Request

Media type

text/plain
Example Value
Schema
{
  "success": true,
  "isSuccess": true,
  "message": "string",
  "data": "string",
  "errors": [
    "string"
  ]
}
No links
409	
Conflict

Media type

text/plain
Example Value
Schema
{
  "success": true,
  "isSuccess": true,
  "message": "string",
  "data": "string",
  "errors": [
    "string"
  ]
}
No links

GET
/api/v1/banners/{id}
Get a banner by ID including its images ordered by DisplayOrder ASC. Public callers can only retrieve active banners.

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
Responses
Code	Description	Links
200	
OK

Media type

text/plain
Controls Accept header.
Example Value
Schema
{
  "success": true,
  "isSuccess": true,
  "message": "string",
  "data": {
    "id": 0,
    "name": "string",
    "description": "string",
    "duration": 5,
    "isActive": true,
    "displayOrder": 0,
    "createdAt": "2026-12-30T10:48:25.732Z",
    "updatedAt": "2026-12-30T10:48:25.732Z",
    "images": [
      {
        "id": 0,
        "bannerId": 0,
        "imageUrl": "string",
        "displayOrder": 0
      }
    ]
  },
  "errors": [
    "string"
  ]
}
No links
404	
Not Found

Media type

text/plain
Example Value
Schema
{
  "success": true,
  "isSuccess": true,
  "message": "string",
  "data": "string",
  "errors": [
    "string"
  ]
}
No links

PUT
/api/v1/banners/{id}
Update banner metadata (Name, Description, Duration). Does not modify images, IsActive, or DisplayOrder.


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
  "name": {
    "en": "string",
    "ru": "string",
    "de": "string",
    "fr": "string"
  },
  "description": {
    "en": "string",
    "ru": "string",
    "de": "string",
    "fr": "string"
  },
  "duration": 5
}
Responses
Code	Description	Links
200	
OK

Media type

text/plain
Controls Accept header.
Example Value
Schema
{
  "success": true,
  "isSuccess": true,
  "message": "string",
  "data": {
    "id": 0,
    "name": "string",
    "description": "string",
    "duration": 5,
    "isActive": true,
    "displayOrder": 0,
    "createdAt": "2026-12-30T10:48:25.737Z",
    "updatedAt": "2026-12-30T10:48:25.737Z",
    "images": [
      {
        "id": 0,
        "bannerId": 0,
        "imageUrl": "string",
        "displayOrder": 0
      }
    ]
  },
  "errors": [
    "string"
  ]
}
No links
400	
Bad Request

Media type

text/plain
Example Value
Schema
{
  "success": true,
  "isSuccess": true,
  "message": "string",
  "data": "string",
  "errors": [
    "string"
  ]
}
No links
404	
Not Found

Media type

text/plain
Example Value
Schema
{
  "success": true,
  "isSuccess": true,
  "message": "string",
  "data": "string",
  "errors": [
    "string"
  ]
}
No links

DELETE
/api/v1/banners/{id}
Delete a banner along with its translations and image files.


Parameters
Try it out
Name	Description
id *
integer($int32)
(path)
id
Responses
Code	Description	Links
200	
OK

Media type

text/plain
Controls Accept header.
Example Value
Schema
{
  "success": true,
  "isSuccess": true,
  "message": "string",
  "data": "string",
  "errors": [
    "string"
  ]
}
No links
404	
Not Found

Media type

text/plain
Example Value
Schema
{
  "success": true,
  "isSuccess": true,
  "message": "string",
  "data": "string",
  "errors": [
    "string"
  ]
}
No links

PATCH
/api/v1/banners/{id}/activate
Activate a banner (sets IsActive = true).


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
Responses
Code	Description	Links
200	
OK

Media type

text/plain
Controls Accept header.
Example Value
Schema
{
  "success": true,
  "isSuccess": true,
  "message": "string",
  "data": {
    "id": 0,
    "name": "string",
    "description": "string",
    "duration": 5,
    "isActive": true,
    "displayOrder": 0,
    "createdAt": "2026-12-30T10:48:25.746Z",
    "updatedAt": "2026-12-30T10:48:25.746Z",
    "images": [
      {
        "id": 0,
        "bannerId": 0,
        "imageUrl": "string",
        "displayOrder": 0
      }
    ]
  },
  "errors": [
    "string"
  ]
}
No links
404	
Not Found

Media type

text/plain
Example Value
Schema
{
  "success": true,
  "isSuccess": true,
  "message": "string",
  "data": "string",
  "errors": [
    "string"
  ]
}
No links

PATCH
/api/v1/banners/{id}/deactivate
Deactivate a banner (sets IsActive = false).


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
Responses
Code	Description	Links
200	
OK

Media type

text/plain
Controls Accept header.
Example Value
Schema
{
  "success": true,
  "isSuccess": true,
  "message": "string",
  "data": {
    "id": 0,
    "name": "string",
    "description": "string",
    "duration": 5,
    "isActive": true,
    "displayOrder": 0,
    "createdAt": "2026-12-30T10:48:25.750Z",
    "updatedAt": "2026-12-30T10:48:25.750Z",
    "images": [
      {
        "id": 0,
        "bannerId": 0,
        "imageUrl": "string",
        "displayOrder": 0
      }
    ]
  },
  "errors": [
    "string"
  ]
}
No links
404	
Not Found

Media type

text/plain
Example Value
Schema
{
  "success": true,
  "isSuccess": true,
  "message": "string",
  "data": "string",
  "errors": [
    "string"
  ]
}
No links

PATCH
/api/v1/banners/{id}/reorder
Reorder a banner using SWAP behavior.


Parameters
Try it out
Name	Description
id *
integer($int32)
(path)
id
Request body

application/json
Example Value
Schema
{
  "newDisplayOrder": 0
}
Responses
Code	Description	Links
200	
OK

Media type

text/plain
Controls Accept header.
Example Value
Schema
{
  "id": "string",
  "oldDisplayOrder": 0,
  "newDisplayOrder": 0,
  "swappedWithId": "string",
  "success": true
}
No links
400	
Bad Request

Media type

text/plain
Example Value
Schema
{
  "success": true,
  "isSuccess": true,
  "message": "string",
  "data": "string",
  "errors": [
    "string"
  ]
}
No links
404	
Not Found

Media type

text/plain
Example Value
Schema
{
  "success": true,
  "isSuccess": true,
  "message": "string",
  "data": "string",
  "errors": [
    "string"
  ]
}
No links

POST
/api/v1/banners/{id}/images
Upload one or more images to a banner (max 10 MB per image, converted to WebP). Returns the updated banner image collection ordered by DisplayOrder ASC.


Parameters
Try it out
Name	Description
id *
integer($int32)
(path)
id
Request body

multipart/form-data
files
array<string>
Responses
Code	Description	Links
200	
OK

Media type

text/plain
Controls Accept header.
Example Value
Schema
{
  "success": true,
  "isSuccess": true,
  "message": "string",
  "data": [
    {
      "id": 0,
      "bannerId": 0,
      "imageUrl": "string",
      "displayOrder": 0
    }
  ],
  "errors": [
    "string"
  ]
}
No links
400	
Bad Request

Media type

text/plain
Example Value
Schema
{
  "success": true,
  "isSuccess": true,
  "message": "string",
  "data": "string",
  "errors": [
    "string"
  ]
}
No links
404	
Not Found

Media type

text/plain
Example Value
Schema
{
  "success": true,
  "isSuccess": true,
  "message": "string",
  "data": "string",
  "errors": [
    "string"
  ]
}
No links

DELETE
/api/v1/banners/{id}/images/{imageId}
Delete a banner image by ID, delete its physical file, and resequence remaining images.


Parameters
Try it out
Name	Description
id *
integer($int32)
(path)
id
imageId *
integer($int32)
(path)
imageId
Responses
Code	Description	Links
200	
OK

Media type

text/plain
Controls Accept header.
Example Value
Schema
{
  "success": true,
  "isSuccess": true,
  "message": "string",
  "data": "string",
  "errors": [
    "string"
  ]
}
No links
404	
Not Found

Media type

text/plain
Example Value
Schema
{
  "success": true,
  "isSuccess": true,
  "message": "string",
  "data": "string",
  "errors": [
    "string"
  ]
}
No links

PATCH
/api/v1/banners/{id}/images/{imageId}/reorder
Reorder a banner image within its banner using SWAP behavior.


Parameters
Try it out
Name	Description
id *
integer($int32)
(path)
id
imageId *
integer($int32)
(path)
imageId
Request body

application/json
Example Value
Schema
{
  "newDisplayOrder": 0
}
Responses
Code	Description	Links
200	
OK

Media type

text/plain
Controls Accept header.
Example Value
Schema
{
  "id": "string",
  "oldDisplayOrder": 0,
  "newDisplayOrder": 0,
  "swappedWithId": "string",
  "success": true
}
No links
400	
Bad Request

Media type

text/plain
Example Value
Schema
{
  "success": true,
  "isSuccess": true,
  "message": "string",
  "data": "string",
  "errors": [
    "string"
  ]
}
No links
404	
Not Found

Media type

text/plain
Example Value
Schema
{
  "success": true,
  "isSuccess": true,
  "message": "string",
  "data": "string",
  "errors": [
    "string"
  ]
}