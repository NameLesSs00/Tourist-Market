// Info Module Enums
    public enum InfoType
    {
        Adult = 1,
        Child = 2,
        Inf = 3
    }

    public enum InfoModule
    {
        Excursion = 1,
        Transfer = 2
    }

AdminInfo


POST
/api/admin/info


Parameters
Try it out
No parameters

Request body

application/json
Example Value
Schema
{
  "type": 1,
  "module": 1,
  "from": 0,
  "to": 0
}
Responses
Code	Description	Links
200	
OK

No links

GET
/api/admin/info


Parameters
Try it out
Name	Description
type
integer($int32)
(query)
Available values : 1, 2, 3


--
module
integer($int32)
(query)
Available values : 1, 2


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

PUT
/api/admin/info/{id}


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
  "type": 1,
  "module": 1,
  "from": 0,
  "to": 0
}
Responses
Code	Description	Links
200	
OK

No links

GET
/api/admin/info/{id}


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

DELETE
/api/admin/info/{id}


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
/api/admin/info/by-module/{module}


Parameters
Try it out
Name	Description
module *
integer($int32)
(path)
Available values : 1, 2


1
Responses
Code	Description	Links
200	
OK