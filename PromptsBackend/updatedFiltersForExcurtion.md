ExcursionCategories


GET
/api/excursion-categories


Parameters
Try it out
Name	Description
search
string
(query)
search
language
string
(query)
language
lang
string
(query)
lang
isPrivate
boolean
(query)

--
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
page
integer($int32)
(query)
Default value : 1

1
Responses
Code	Description	Links
200	
OK

No links

POST
/api/excursion-categories


Parameters
Try it out
No parameters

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
  "type": 1,
  "displayOrder": 0,
  "isPrivate": true
}
Responses
Code	Description	Links
200	
OK

No links

GET
/api/excursion-categories/{id}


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
lang
string
(query)
lang
Responses
Code	Description	Links
200	
OK

No links

PUT
/api/excursion-categories/{id}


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
  "name": {
    "en": "string",
    "ru": "string",
    "de": "string",
    "fr": "string"
  },
  "type": 1,
  "displayOrder": 0,
  "isActive": true,
  "isPrivate": true
}
Responses
Code	Description	Links
200	
OK

No links

DELETE
/api/excursion-categories/{id}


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