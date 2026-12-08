public enum ImageType
 {
     Hero = 1,
     Transfer = 2,
     PrivateExcursion = 3,
     GroupExcursion = 4,
     Product = 5,
     SubService = 6
 }

GenericImages


GET
/api/GenericImages


Parameters
Try it out
Name	Description
type
integer($int32)
(query)
Available values : 1, 2, 3, 4, 5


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
Responses
Code	Description	Links
200	
OK

No links

POST
/api/GenericImages


Parameters
Cancel
Reset
No parameters

Request body

multipart/form-data
file
string($binary)
No file chosen
Send empty value
type
integer($int32)

1
Send empty value
displayOrder
integer($int32)
0
Send empty value
Execute
Responses
Code	Description	Links
200	
OK

No links

GET
/api/GenericImages/{id}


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

No links

PUT
/api/GenericImages/{id}


Parameters
Try it out
Name	Description
id *
integer($int32)
(path)
id
Request body

multipart/form-data
file
string($binary)
type
integer($int32)
displayOrder
integer($int32)
Responses
Code	Description	Links
200	
OK

No links

DELETE
/api/GenericImages/{id}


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

No links

GET
/api/GenericImages/by-type/{type}


Parameters
Try it out
Name	Description
type *
integer($int32)
(path)
Available values : 1, 2, 3, 4, 5


1
Responses
Code	Description	Links
200	
OK

No links

PUT
/api/GenericImages/reorder


Parameters
Try it out
No parameters

Request body

application/json
Example Value
Schema
{
  "type": 1,
  "items": [
    {
      "id": 0,
      "displayOrder": 0
    }
  ]
}
Responses
Code	Description	Links
200	
OK