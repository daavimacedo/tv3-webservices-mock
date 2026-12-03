## **Brazilian Digital TV System Forum** **TV 3.0 Conformance Test Suite** **TV 3.0 Application Coding**

## 

## 

## 

## **ST3\_C\_TA\_047**

## **Test Assertions**

# TV 3.0 WebServices Filters for target applications

## 

## ABNT NBR 25608:2025 Clauses C.6.7.3 to C.6.7.6 and 10.1

## 

## 

## 

## 

## 

## Version 1.0

# 

# 

# Index

[ST3\_C\_TA\_047\_001](#st3_c_ta_047_001)

[ST3\_C\_TA\_047\_002](#st3_c_ta_047_002)

[ST3\_C\_TA\_047\_003](#st3_c_ta_047_003)

[ST3\_C\_TA\_047\_004](#st3_c_ta_047_004)

[ST3\_C\_TA\_047\_005](#st3_c_ta_047_005)

[ST3\_C\_TA\_047\_006](#st3_c_ta_047_006)

[ST3\_C\_TA\_047\_007](#st3_c_ta_047_007)

[ST3\_C\_TA\_047\_008](#st3_c_ta_047_008)

[ST3\_C\_TA\_047\_009](#st3_c_ta_047_009)

[ST3\_C\_TA\_047\_010](#st3_c_ta_047_010)

[ST3\_C\_TA\_047\_011](#st3_c_ta_047_011)

[ST3\_C\_TA\_047\_012](#st3_c_ta_047_012)

[ST3\_C\_TA\_047\_013](#st3_c_ta_047_013)

[ST3\_C\_TA\_047\_014](#st3_c_ta_047_014)

[ST3\_C\_TA\_047\_015](#st3_c_ta_047_015)

[ST3\_C\_TA\_047\_016](#st3_c_ta_047_016)

[ST3\_C\_TA\_047\_017](#st3_c_ta_047_017)

[ST3\_C\_TA\_047\_018](#st3_c_ta_047_018)

[ST3\_C\_TA\_047\_019](#st3_c_ta_047_019)

[ST3\_C\_TA\_047\_020](#st3_c_ta_047_020)

[ST3\_C\_TA\_047\_021](#st3_c_ta_047_021)

[ST3\_C\_TA\_047\_022](#st3_c_ta_047_022)

[ST3\_C\_TA\_047\_023](#st3_c_ta_047_023)

[ST3\_C\_TA\_047\_024](#st3_c_ta_047_024)

[ST3\_C\_TA\_047\_025](#st3_c_ta_047_025)

[ST3\_C\_TA\_047\_026](#st3_c_ta_047_026)

[ST3\_C\_TA\_047\_027](#st3_c_ta_047_027)

[ST3\_C\_TA\_047\_028](#st3_c_ta_047_028)

[ST3\_C\_TA\_047\_029](#st3_c_ta_047_029)

[ST3\_C\_TA\_047\_030](#st3_c_ta_047_030)

[ST3\_C\_TA\_047\_031](#st3_c_ta_047_031)

[ST3\_C\_TA\_047\_032](#st3_c_ta_047_032)

[ST3\_C\_TA\_047\_033](#st3_c_ta_047_033)

[ST3\_C\_TA\_047\_034](#st3_c_ta_047_034)

[ST3\_C\_TA\_047\_035](#st3_c_ta_047_035)

[ST3\_C\_TA\_047\_036](#st3_c_ta_047_036)

[ST3\_C\_TA\_047\_037](#st3_c_ta_047_037)

[ST3\_C\_TA\_047\_038](#st3_c_ta_047_038)

[ST3\_C\_TA\_047\_039](#st3_c_ta_047_039)

[ST3\_C\_TA\_047\_040](#st3_c_ta_047_040)

[ST3\_C\_TA\_047\_041](#st3_c_ta_047_041)

[ST3\_C\_TA\_047\_042](#st3_c_ta_047_042)

[ST3\_C\_TA\_047\_043](#st3_c_ta_047_043)

[ST3\_C\_TA\_047\_044](#st3_c_ta_047_044)

[ST3\_C\_TA\_047\_045](#st3_c_ta_047_045)

[ST3\_C\_TA\_047\_046](#st3_c_ta_047_046)

[ST3\_C\_TA\_047\_047](#st3_c_ta_047_047)

[ST3\_C\_TA\_047\_048](#st3_c_ta_047_048)

[ST3\_C\_TA\_047\_049](#st3_c_ta_047_049)

[ST3\_C\_NA\_047\_001](#st3_c_na_047_001)

[ST3\_C\_NA\_047\_002](#st3_c_na_047_002)

[ST3\_C\_NA\_047\_003](#st3_c_na_047_003)

[ST3\_C\_NA\_047\_004](#st3_c_na_047_004)

# 

# 

# Version history

| Version | Date | Version notes |
| :---- | :---- | :---- |
| 1.0 | YYYY/MM/DD | Initial version |

| Test Assertion ID | ST3\_C\_TA\_047\_001 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Table 10   |
| **Target** | Registration of the Broadcaster Application as a target application for TV 3.0 WebServices.   |
| **Normative statement** | (Table 10 (conclusion))  targetApplication  (Use: 0..1)  — Contains information to register the Broadcaster Application as a target application of the TV 3.0 WebServices (...). With this information, **the Broadcaster Application is registered in TV 3.0 WebServices by the Application Lifecycle Manager before this application is executed for the first time.**  @displayName  (Use: 1; Data Type: xs:string)  — Name of the target application for purposes of displaying to the viewer.  filter  (Use: 1..N)  — URL filter to register as target application.  @scheme  (Use: 1; Data Type: xs:string)  — "scheme" of the URL filter.  @host  (Use: 0..1; Data Type: xs:string)  — "host" of the URL filter.  @path  (Use: 0..1; Data Type: xs:string)  — "path" of the URL filter. |
| **Test Case IDs** | ST3\_C\_TC\_047\_001\_001 ST3\_C\_TC\_047\_001\_002 ST3\_C\_TC\_047\_001\_003 |

| Test Assertion ID | ST3\_C\_TA\_047\_002 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Table C.42   |
| **Target** | URL filters redefinition for a previously registered target application using targetId |
| **Normative statement** | (Table C.42 \- Request format)  http\://\<host\>/tv3/register-target    (Table C.42 \- Type of operation)  POST    (Table C.42 \- Description)  This API provides a standardized way that allows an application installed on the receiver (regardless of its origin and runtime environment) to register URL filters for subsequent access via deep links.    (Table C.42 \- Message body)  {     (...)     "targetId": "\<string\>",     (...)  }  Where:  \- "targetId": Optional. **If included, allows a previously registered target application to redo its URL filter definitions. The filter list attribution is not cumulative, but rather a simple replacement of the previous list.** (...)  (Table C.42 \- Response example/format)  (...) the response is a JSON object representing the application, in accordance with the same structure defined for the elements of the "targetApps" list in C.6.7.4, reflecting that the target application has been registered and its URL filters have been correctly added.    (Table C.42 \- Restrictions)  This API shall only be accessible to local clients. |
| **Test Case IDs** | ST3\_C\_TC\_047\_002\_001 ST3\_C\_TC\_047\_002\_002 |

| Test Assertion ID | ST3\_C\_TA\_047\_003 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Table C.42   |
| **Target** | Mandatory parameter in "filters" elements |
| **Normative statement** | (Table C.42 \- Request format)  http\://\<host\>/tv3/register-target    (Table C.42 \- Type of operation)  POST    (Table C.42 \- Description)  This API provides a standardized way that allows an application installed on the receiver (regardless of its origin and runtime environment) to register URL filters for subsequent access via deep links.    (Table C.42 \- Message body)  {     (...)     "filters": \[    	{       	"scheme": "\<string\>",       	(...)    	},    	...     \]  }  Where:  \- "filters": List that can contain one or more URL filters.  **In each element in the "filters" list, the "scheme" field is mandatory** (...)    (Table C.42 \- Response example/format)  (...) the response is a JSON object representing the application, in accordance with the same structure defined for the elements of the "targetApps" list in C.6.7.4, reflecting that the target application has been registered and its URL filters have been correctly added.    (Table C.42 \- Restrictions)  This API shall only be accessible to local clients |
| **Test Case IDs** | ST3\_C\_TC\_047\_003\_001 |

| Test Assertion ID | ST3\_C\_TA\_047\_004 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Table C.42   |
| **Target** | First URL filters registration for associated local target applicationsaplications (If "targetId" is not included)  |
| **Normative statement** | (Table C.42 \- Request format)  http\://\<host\>/tv3/register-target    (Table C.42 \- Type of operation)  POST    (Table C.42 \- Description)  This API provides a standardized way that allows an application installed on the receiver (regardless of its origin and runtime environment) to register URL filters for subsequent access via deep links.    (Table C.42 \- Message body)  {     (...)     "displayName": "\<string\>",     (...)  }  Where:  \- (...) If "targetId" is not included, the call is treated as the registration of a new target application. In this case, a new "targetId" is generated and returned by the platform.  \- "**displayName": Mandatory on a first registration** (...)**.** Name of the target application, for purposes of displaying to the user.  (...)    (Table C.42 \- Response example/format)  (...) the response is a JSON object representing the application, in accordance with the same structure defined for the elements of the "targetApps" list in C.6.7.4, reflecting that the target application has been registered and its URL filters have been correctly added.    (Table C.42 \- Restrictions)  This API shall only be accessible to local clients. |
| **Test Case IDs** | ST3\_C\_TC\_047\_004\_001 |

| Test Assertion ID | ST3\_C\_TA\_047\_005 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Table C.42 |
| **Target** | First URL filters registration for stand-alone local clients   |
| **Normative statement** | (Table C.42 \- Request format)  http\://\<host\>/tv3/register-target    (Table C.42 \- Type of operation)  POST    (Table C.42 \- Description)  This API provides a standardized way that allows an application installed on the receiver (regardless of its origin and runtime environment) to register URL filters for subsequent access via deep links.    (Table C.42 \- Message body)  {     (...)     "canonicalName": "\<string\>",     (...)  }  Where:  \- (...) If "targetId" is not included, the call is treated as the registration of a new target application. In this case, a new "targetId" is generated and returned by the platform.  **\- "canonicalName": Mandatory for stand-alone local clients on a first registration** (…). Corresponds to a string responsible for identifying the target application to the PRP’s Operating System.    (Table C.42- Possible error codes)  **For stand-alone local clients, the field "canonicalName" is mandatory.**    (Table C.42 \- Response example/format)  (...) the response is a JSON object representing the application, in accordance with the same structure defined for the elements of the "targetApps" list in C.6.7.4, reflecting that the target application has been registered and its URL filters have been correctly added.    (Table C.42 \- Restrictions)  This API shall only be accessible to local clients.   |
| **Test Case IDs** | ST3\_C\_TC\_047\_005\_001 |

| Test Assertion ID | ST3\_C\_TA\_047\_006 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Table C.42.   |
| **Target** | Error in the message body  |
| **Normative statement** | Request format)  http\://\<host\>/tv3/register-target    (Type of operation)  POST    (Description)  This API provides a standardized way that allows an application installed on the receiver (regardless of its origin and runtime environment) to register URL filters for subsequent access via deep links.    (Message body)  {     "targetId": "\<string\>",     "displayName": "\<string\>",     "canonicalName": "\<string\>",     "filters": \[    	{       	"scheme": "\<string\>",       	"host": "\<string\>",       	"path": "\<string\>"    	},    	…     \]  }    (Possible error codes)  101: **If any of the fields in the message body have an invalid value** (for example, if "targetId" does not correspond to a registered target application, or if "filters" is not in accordance with the described structure), **or if the message body is not a valid JSON object.** |
| **Test Case IDs** | ST3\_C\_TC\_047\_006\_001 ST3\_C\_TC\_047\_006\_002 ST3\_C\_TC\_047\_006\_003 |

| Test Assertion ID | ST3\_C\_TA\_047\_007 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Table C.42.  |
| **Target** | Mandatory fields of API for registering filters for target applications are missing   |
| **Normative statement** | (Request format)  http\://\<host\>/tv3/register-target    (Type of operation)		  POST    (Description)  This API provides a standardized way that allows an application installed on the receiver (regardless of its origin and runtime environment) to register URL filters for subsequent access via deep links.    (Message body)  {     "targetId": "\<string\>",     "displayName": "\<string\>",     "canonicalName": "\<string\>",     "filters": \[    	{       	"scheme": "\<string\>",       	"host": "\<string\>",       	"path": "\<string\>"    	},    	…     \]  }    (Possible error codes)  **105: If the message body is a valid JSON object, but any of the mandatory fields are missing** (...)  |
| **Test Case IDs** | ST3\_C\_TC\_047\_007\_001 ST3\_C\_TC\_047\_007\_002 |

| Test Assertion ID | ST3\_C\_TA\_047\_008 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Table C.42.  |
| **Target** | The platform does not support the registration  |
| **Normative statement** | (Request format)  http\://\<host\>/tv3/register-target    (Type of operation)		  POST    (Description)  This API provides a standardized way that allows an application installed on the receiver (regardless of its origin and runtime environment) to register URL filters for subsequent access via deep links.    (Possible error codes)  **106: If invoked from a non-local client, or if invoked from a stand-alone local client and the platform does not support this type of registration.** |
| **Test Case IDs** | ST3\_C\_TC\_047\_0087\_001 ST3\_C\_TC\_047\_008\_002 |

| Test Assertion ID | ST3\_C\_TA\_047\_009 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Table C.42.  |
| **Target** |  Issue with the accessToken |
| **Normative statement** | (Request format)  http\://\<host\>/tv3/register-target    (Type of operation)		  POST    (Description)  This API provides a standardized way that allows an application installed on the receiver (regardless of its origin and runtime environment) to register URL filters for subsequent access via deep links.    (Possible error codes)  **107: If invoked from a stand-alone local client and the platform supports this type of registration, but the accessToken has been omitted, is invalid or has expired.** |
| **Test Case IDs** | ST3\_C\_TC\_047\_0097\_001 ST3\_C\_TC\_047\_009\_002 ST3\_C\_TC\_047\_009\_003 |

| Test Assertion ID | ST3\_C\_TA\_047\_010 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Clause C.6.7.3.2.   |
| **Target** | Removal of target applications registered from an associated local client   |
| **Normative statement** | A target application registered from an associated local client   shall be removed from the registry (along with its filters and associated deep-link calls) if the client responsible for its registration is removed from its private base (...)   |
| **Test Case IDs** | ST3\_C\_TC\_047\_0107\_001 |

| Test Assertion ID | ST3\_C\_TA\_047\_011 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Clause C.6.7.3.2.   |
| **Target** | Removal of target applications registered by stand-alone client (registering is uninstalled)   |
| **Normative statement** | (…) Target applications registered by stand-alone local clients shall be removed if the registering client is uninstalled (…)   |
| **Test Case IDs** | ST3\_C\_TC\_047\_01100\_0010 |

| Test Assertion ID | ST3\_C\_TA\_047\_012 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Clause C.6.7.3.2.   |
| **Target** | Removal of target applications registered by stand-alone client (access is revoked)   |
| **Normative statement** | (…) Target applications registered by stand-alone local clients shall be removed if (…) its authorization to access TV 3.0 WebServices APIs is revoked.   |
| **Test Case IDs** | ST3\_C\_TC\_047\_01200\_0010 |

| Test Assertion ID | ST3\_C\_TA\_047\_013 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Clause C.6.7.3.3, Table C.42   |
| **Target** | Successive calls from a local client   |
| **Normative statement** | (Table C.42 \- Request format)  http\://\<host\>/tv3/register-target    (Table C.42 \- Type of operation)  POST    (Table C.42 \- Description)  This API provides a standardized way that allows an application installed on the receiver (regardless of its origin and runtime environment) to register URL filters for subsequent access via deep links.    (Table C.42 \- Message body)  {     (...)     "targetId": "\<string\>",     (...)     "filters": \[    	{       	   (...)    	},    	...      \]  }    (C.6.7.3.3)  **If an associated local client has already registered through this API and makes any subsequent call to it without including the "targetId" field, TV 3.0 WebServices shall treat this situation as a replacement of the previously registered filter list. That is, it shall return a successful request, assigning the same "targetId" in the response.**    To do so, the implementation of TV 3.0 WebServices shall maintain a persistent structure that links each distinct associated local client to its respective targetId (...)  |
| **Test Case IDs** | ST3\_C\_TC\_047\_01300\_0010 ST3\_C\_TC\_047\_013\_002 |

| Test Assertion ID | ST3\_C\_TA\_047\_014 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Clause C.6.7.3.5, Table C.42   |
| **Target** | Ways for local stand-alone clients to identify themselves   |
| **Normative statement** | (Table C.42 \- Request format)  http\://\<host\>/tv3/register-target    (Table C.42 \- Type of operation)  POST    (Table C.42 \- Description)  This API provides a standardized way that allows an application installed on the receiver (regardless of its origin and runtime environment) to register URL filters for subsequent access via deep links.    (Table C.42 \- Message body)  {     (...)     "targetId": "\<string\>",     "canonicalName": "\<string\>",     (...)  }    (C.6.7.3.5)  **Stand-alone local clients can register or change their URL filters by identifying themselves by their "canonicalName" or by their "targetId" and the client can send either or both identifiers in the filter registration API request to target applications.**  (...)  |
| **Test Case IDs** | ST3\_C\_TC\_047\_01400\_0010 ST3\_C\_TC\_047\_014\_002 ST3\_C\_TC\_047\_014\_003 |

| Test Assertion ID | ST3\_C\_TA\_047\_015 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Clause C.6.7.3.5, Table C.42.  |
| **Target** | Fields do not refer to the same client   |
| **Normative statement** | (Table C.42 \- Request format)  http\://\<host\>/tv3/register-target    (Table C.42 \- Type of operation)  POST    (Table C.42 \- Description)  This API provides a standardized way that allows an application installed on the receiver (regardless of its origin and runtime environment) to register URL filters for subsequent access via deep links.    (Table C.42 \- Message body)  {     (...)     "targetId": "\<string\>",     "canonicalName": "\<string\>",     (...)  }    (C.6.7.3.5)  (...)  **If "canonicalName" and "targetId" are sent in this API request, but do not refer to the same client, the implementation returns error 101\.**  (...) |
| **Test Case IDs** | ST3\_C\_TC\_047\_01500\_0010 |

| Test Assertion ID | ST3\_C\_TA\_047\_016 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Clause C.6.7.3.5, Table C.42   |
| **Target** | Field(s) with a reference different from that of the client who registered that filter   |
| **Normative statement** | (Table C.42 \- Request format)  http\://\<host\>/tv3/register-target    (Table C.42 \- Type of operation)  POST    (Table C.42  \- Description)  This API provides a standardized way that allows an application installed on the receiver (regardless of its origin and runtime environment) to register URL filters for subsequent access via deep links.    (Table C.42 \- Message body)  {     (...)     "targetId": "\<string\>",     "canonicalName": "\<string\>",     (...)  }    (C.6.7.3.5)  (...)  **The implementation may return error 101, if it can verify that the request to this API is not authentic, that is, if it is verified that the "canonicalName" and/or the "targetId" sent are valid, but refer to another client, other than the one that originated the filter registration**  (...)  |
| **Test Case IDs** | ST3\_C\_TC\_047\_01600\_0010 ST3\_C\_TC\_047\_016\_002 ST3\_C\_TC\_047\_016\_003 |

| Test Assertion ID | ST3\_C\_TA\_047\_017 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Clause C.6.7.3.5, Table C.42   |
| **Target** | Support for records with identical URL filters   |
| **Normative statement** | (Table C.42 \- Request format)  http\://\<host\>/tv3/register-target    (Table C.42 \- Type of operation)  POST    (Table C.42 \- Description)  This API provides a standardized way that allows an application installed on the receiver (regardless of its origin and runtime environment) to register URL filters for subsequent access via deep links.    (Table C.42 – Message body)  {     (...)     "filters": \[    	{       	    (...)    	},    	...     \]  }    (C.6.7.3.5)  **The registration of target applications with identical URL filters shall be supported.** It is up to the TV 3.0 AoP implementation how to resolve potential conflicts and decide (or let the user decide) what target application should handle the URL.  |
| **Test Case IDs** | ST3\_C\_TC\_047\_01700\_0010 ST3\_C\_TC\_047\_017\_002 |

| Test Assertion ID | ST3\_C\_TA\_047\_018 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Table C.43   |
| **Target** | List of target applications with filters compatible with the provided URL.   |
| **Normative statement** | (Request format)  http(s)://\<host\>/tv3/target-apps\[/\<target-id\>\]?url=\<url\>    (Type of operation)  GET    (Description)  Lists the currently installed target applications, with their current state and registered URL filters (...)  **The API does not list all target applications installed in the TV 3.0 receiver indiscriminately, but rather those that have registered filters compatible with the mandatory \<url\> paramete**r  (...)    (Query parameters)  \- url: URL to be tested for applications with compatible registered filters.  |
| **Test Case IDs** | ST3\_C\_TC\_047\_01800\_0010 |

| Test Assertion ID | ST3\_C\_TA\_047\_019 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Table C.43   |
| **Target** | Stricter filter restriction using a parameter   |
| **Normative statement** | (Request format)  http(s)://\<host\>/tv3/target-apps\[/\<target-id\>\]?url=\<url\>    (Type of operation)  GET    (Description)  Lists the currently installed target applications, with their current state and registered URL filters (...)  **The optional \<target-id\> parameter allows further restriction of the filter, to include only the specified target application.**    (Query parameters)  \- url: URL to be tested for applications with compatible registered filters.  |
| **Test Case IDs** | ST3\_C\_TC\_047\_01900\_0010 |

| Test Assertion ID | ST3\_C\_TA\_047\_020 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Table C.43   |
| **Target** | Query of an unregistered target application   |
| **Normative statement** | (Request format)  http(s)://\<host\>/tv3/target-apps\[/\<target-id\>\]?url=\<url\>    (Type of operation)  GET    (Description)  Lists the currently installed target applications, with their current state and registered URL filters (...)    (Possible error codes)  **101: If \<target-id\> does not correspond to a registered target application.**  |
| **Test Case IDs** | ST3\_C\_TC\_047\_0200\_0010 |

| Test Assertion ID | ST3\_C\_TA\_047\_021 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Table C.43   |
| **Target** | API query without a specified URL   |
| **Normative statement** | (Request format)  http(s)://\<host\>/tv3/target-apps\[/\<target-id\>\]?url=\<url\>    (Type of operation)  GET    (Description)  Lists the currently installed target applications, with their current state and registered URL filters (...)    (Possible error codes)  **105: If the url is not specified**  |
| **Test Case IDs** | ST3\_C\_TC\_047\_02100\_0010 |

| Test Assertion ID | ST3\_C\_TA\_047\_022 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Table C.43   |
| **Target** | Issue with the accessToken  |
| **Normative statement** | (Request format)  http(s)://\<host\>/tv3/target-apps\[/\<target-id\>\]?url=\<url\>    (Type of operation)  GET    (Description)  Lists the currently installed target applications, with their current state and registered URL filters (...)    (Possible error codes)  **107: If invoked from a non-local client or stand-alone local client and the accessToken is omitted, invalid or has expired.** |
| **Test Case IDs** | ST3\_C\_TC\_047\_02200\_0010 ST3\_C\_TC\_047\_022\_002 ST3\_C\_TC\_047\_022\_003 ST3\_C\_TC\_047\_022\_004 ST3\_C\_TC\_047\_022\_005 ST3\_C\_TC\_047\_022\_006 |

| Test Assertion ID | ST3\_C\_TA\_047\_023 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Table C.43   |
| **Target** | List of target applications matching the search   |
| **Normative statement** | (Request format)  http(s)://\<host\>/tv3/target-apps\[/\<target-id\>\]?url=\<url\>    (Type of operation)  GET    (Description)  Lists the currently installed target applications, with their current state and registered URL filters (...)    (Observation)  **All applications registered using API C.6.7.3 shall be listed using this API, if they match the search criteria** (…) |
| **Test Case IDs** | ST3\_C\_TC\_047\_02300\_0010 ST3\_C\_TC\_047\_023\_002 |

| Test Assertion ID | ST3\_C\_TA\_047\_024 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Table C.43   |
| **Target** | List of applications registered by other mechanisms (optional)   |
| **Normative statement** | (Request format)  http(s)://\<host\>/tv3/target-apps\[/\<target-id\>\]?url=\<url\>    (Type of operation)  GET    (Description)  Lists the currently installed target applications, with their current state and registered URL filters (...)    (Observation)  (...) **if the platform supports registration of deep links filters using other mechanisms, the applications that did this registration and match the search criteria may also be listed** (...)  |
| **Test Case IDs** | ST3\_C\_TC\_047\_024\_001 |

| Test Assertion ID | ST3\_C\_TA\_047\_025 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Table C.43   |
| **Target** | Query without target application found |
| **Normative statement** | (Request format)  http(s)://\<host\>/tv3/target-apps\[/\<target-id\>\]?url=\<url\>    (Type of operation)  GET    (Description)  Lists the currently installed target applications, with their current state and registered URL filters (...)    (Observation)  **If no target applications are currently installed or no target applications match the search criteria, the API shall return an empty list.** |
| **Test Case IDs** | ST3\_C\_TC\_047\_02500\_0010 ST3\_C\_TC\_047\_025\_002 |

| Test Assertion ID | ST3\_C\_TA\_047\_026 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Clause C.6.7.4.2   |
| **Target** | Restriction on listing target applications that are local clients   |
| **Normative statement** | Applications registered via API C.6.7.3 and which are associated local clients, shall only appear in the list returned by API C.6.7.4 if the associated DTV service is currently selected.   |
| **Test Case IDs** | ST3\_C\_TC\_047\_02600\_0010 |

| Test Assertion ID | ST3\_C\_TA\_047\_027 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Table C.44   |
| **Target** | Parameter definitions when changing state or priority by passing only targetId   |
| **Normative statement** | (Request format)  http(s)://\<host\>/tv3/target-apps    (Type of operation)  POST    (Description)  This API allows (...) (2) alter the state and/or priority of a target application using its "targetId".    (Message body)  (…)  Form (2):  {  	"targetId": "\<string\>",  	"action": "\<start\|stop\>",  	"priority": "\<background\|foreground\>"  }    Where:  (…)  \- "targetId": Target application identifier.  \- "action": Optionally included if it is desired to run or terminate the application.  \- "priority": Optionally included if it is desired to modify the priority of a running application.    **When only the field "targetId" is specified in the message body and the fields "action" and "priority" are omitted, the definitions "action": "start" and "priority": "foreground” are implied** (…)    (Table C.44 \- Response example/format)  If successful, the response is the JSON object representing the application, in accordance with the same structure defined for the elements of the "targetApps" list in C.6.7.4 (...)  |
| **Test Case IDs** | ST3\_C\_TC\_047\_02700\_0010 |

| Test Assertion ID | ST3\_C\_TA\_047\_028 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Table C.44   |
| **Target** | Reflection of recent state changes   |
| **Normative statement** | (Request format)  http(s)://\<host\>/tv3/target-apps    (Type of operation)  POST    (Description)  This API allows (...) (2) alter the state and/or priority of a target application using its "targetId".    (Message body)  (…)  Form (2):  {  	"targetId": "\<string\>",  	"action": "\<start\|stop\>",  	"priority": "\<background\|foreground\>"  }    Where:  (…)  \- "targetId": Target application identifier.  \- "action": Optionally included if it is desired to run or terminate the application.  \- "priority": Optionally included if it is desired to modify the priority of a running application.  (...)    (Table C.44 \- Response example/format)  If successful, the response is the JSON object representing the application, in accordance with the same structure defined for the elements of the "targetApps" list in C.6.7.4, **with the "running" and "priority" fields reflecting the recently altered state.**  |
| **Test Case IDs** | ST3\_C\_TC\_047\_02800\_0010 ST3\_C\_TC\_047\_028\_002 |

| Test Assertion ID | ST3\_C\_TA\_047\_029 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Table C.44 and Clause C.6.7.5.2   |
| **Target** | Error in the message body |
| **Normative statement** | (Table C.44 \- Request format)  http(s)://\<host\>/tv3/target-apps    (Table C.44 \-Type of operation)  POST    (Table C.44 \- Description)  This API allows (...) (2) alter the state and/or priority of a target application using its "targetId".      (Table C.44 \- Message Body)  Form (1):  {  	"url": "\<custom-scheme-url\>"  }  Form (2):  {  (...)  	"action": "\<start\|stop\>",  	"priority": "\<background\|foreground\>"  }  Where:  (...)  \- "url": URL for activating a deep link. (...) \-"action": Optionally included if it is desired to run or terminate the application.  \-"priority": Optionally included if it is desired to modify the priority of a running application.    (Table C.44 \- Possible error codes)  **101: If any of the fields in the message body has an invalid value or if the message body is not a valid JSON object.**  (C.6.7.5.2)  **Error 101 is sent as a response when a request is received with an invalid transition name or priority name** (…) (…) **if the value of the "url" field is not a valid URL, the TV 3.0 WebServices implementation shall return error 101\.**   |
| **Test Case IDs** | ST3\_C\_TC\_047\_02900\_0010 ST3\_C\_TC\_047\_029\_002 ST3\_C\_TC\_047\_029\_003 ST3\_C\_TC\_047\_029\_004 ST3\_C\_TC\_047\_029\_005 |

| Test Assertion ID | ST3\_C\_TA\_047\_030 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Table C.44   |
| **Target** | Operation without user confirmation (optional)  |
| **Normative statement** | (Request format)  http(s)://\<host\>/tv3/target-apps    (Type of operation)  POST    (Description)  This API allows (1) activation of a target application from a customized URL (which may contain the deep link action to be undertaken), or (2) alter the state and/or priority of a target application using its "targetId".    (Possible error codes)  **102: If the operation requires user confirmation and this is denied.**  |
| **Test Case IDs** | ST3\_C\_TC\_047\_0300\_0010 |

| Test Assertion ID | ST3\_C\_TA\_047\_031 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Table C.44   |
| **Target** | Absence of a mandatory parameter   |
| **Normative statement** | (Request format)  http(s)://\<host\>/tv3/target-apps    (Type of operation)  POST    (Description)  This API allows (1) activation of a target application from a customized URL (which may contain the deep link action to be undertaken), or (2) alter the state and/or priority of a target application using its "targetId".  (Possible error codes) **105: If (…) one of the mandatory fields is missing.**   |
| **Test Case IDs** | ST3\_C\_TC\_047\_03100\_0010 ST3\_C\_TC\_047\_031\_002 |

| Test Assertion ID | ST3\_C\_TA\_047\_032 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Table C.44   |
| **Target** | Issue with the accessToken  |
| **Normative statement** | (Request format)  http(s)://\<host\>/tv3/target-apps    (Type of operation)  POST    (Description)  This API allows (1) activation of a target application from a customized URL (which may contain the deep link action to be undertaken), or (2) alter the state and/or priority of a target application using its "targetId".    (Possible error codes)  **107: If invoked from a non-local client or stand-alone local client and the accessToken is omitted, invalid, or has expired.** |
| **Test Case IDs** | ST3\_C\_TC\_047\_03200\_0010 ST3\_C\_TC\_047\_032\_002 ST3\_C\_TC\_047\_032\_003 ST3\_C\_TC\_047\_032\_004 ST3\_C\_TC\_047\_032\_005 ST3\_C\_TC\_047\_032\_006 |

| Test Assertion ID | ST3\_C\_TA\_047\_033 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Table C.44   |
| **Target** | Lack of connection to provide resources   |
| **Normative statement** | (Request format)  http(s)://\<host\>/tv3/target-apps    (Type of operation)  POST    (Description)  This API allows (1) activation of a target application from a customized URL (which may contain the deep link action to be undertaken), or (2) alter the state and/or priority of a target application using its "targetId".    (Possible error codes)  **400: If running the application and/or the deep link requires network resources and there is no connection.** |
| **Test Case IDs** | ST3\_C\_TC\_047\_03300\_0010 |

| Test Assertion ID | ST3\_C\_TA\_047\_034 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Table C.44 and Clause C.6.7.5.2    |
| **Target** | Problem with the state transition   |
| **Normative statement** | (Table C.44 \- Request format)  http(s)://\<host\>/tv3/target-apps    (Table C.44 \-Type of operation)  POST    (Table C.44 \- Description)  This API allows (...) (2) alter the state and/or priority of a target application using its "targetId".    (Table C.44 \- Possible error codes)  **401: If form (2) is used and the state transition is invalid or not supported.**    (C.6.7.5.2)  **Errors 401 (…) are used as a response to a request, when the name passed is valid, but the state transition (…) is not possible (…)** |
| **Test Case IDs** | ST3\_C\_TC\_047\_03400\_0010 |

| Test Assertion ID | ST3\_C\_TA\_047\_035 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Table C.44 and Clause C.6.7.5.2   |
| **Target** | Problem with the priority transition   |
| **Normative statement** | (Table C.44 \- Request format)  http(s)://\<host\>/tv3/target-apps    (Table C.44 \-Type of operation)  POST    (Table C.44 \- Description)  This API allows (...) (2) alter the state and/or priority of a target application using its "targetId".    (Table C.44 \- Possible error codes)  **402: If form (2) is used and the priority transition is invalid or not supported.**    (C.6.7.5.2)  **Errors (…) 402 are used as a response to a request, when the name passed is valid, but the (…) priority change is not possible (…)**  |
| **Test Case IDs** | ST3\_C\_TC\_047\_03500\_0010 |

| Test Assertion ID | ST3\_C\_TA\_047\_036 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Table C.44 and Clause C.6.7.5.2   |
| **Target** | Missing target application compatible with the provided URL   |
| **Normative statement** | (Table C.44 \- Request format)  http(s)://\<host\>/tv3/target-apps    (Table C.44 \-Type of operation)  POST    (Table C.44 \- Description)  This API allows (1) activation of a target application from a customized URL (which may contain the deep link action to be undertaken) (...)    (Table C.44 \- Possible error codes)  **403: If form (1) is used and no installed target application has a filter compatible with the requested URL.**    (C.6.7.5.2)  **In a request with a value of the "url" field that is a valid URL, but there is no registered filter that matches this URL, error 403 is returned** |
| **Test Case IDs** | ST3\_C\_TC\_047\_03600\_0010 |

| Test Assertion ID | ST3\_C\_TA\_047\_037 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Table C.44    |
| **Target** | Display a confirmation pop-up before executing the deep link (optional)   |
| **Normative statement** | (Observation)  Displaying, or not, a confirmation pop-up before running the deep link (and recording, or not, this first confirmation for  subsequent use); |
| **Test Case IDs** | ST3\_C\_TC\_047\_03700\_0010 |

| Test Assertion ID | ST3\_C\_TA\_047\_038 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Table C.44    |
| **Target** | DTV service context termination (optional)   |
| **Normative statement** | (Observation)  Terminating, or not, the DTV service context (and, as a result, the current Broadcaster Application) automatically when a deep link is running.  |
| **Test Case IDs** | ST3\_C\_TC\_047\_03800\_0010 |

| Test Assertion ID | ST3\_C\_TA\_047\_039 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Table C.44    |
| **Target** | Identification of an uninstalled application for possible installation (optional)   |
| **Normative statement** | (Observation)  Even if the specific application dealing with a deep link is not installed, the PRP’s operating system may be capable of identifying its source and running the portal or app store that allows the user to install this application.  |
| **Test Case IDs** | ST3\_C\_TC\_047\_03900\_0010 |

| Test Assertion ID | ST3\_C\_TA\_047\_040 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Clause C.6.7.5.3.1   |
| **Target** | Error executing a deep link without the associated DTV service currently selected   |
| **Normative statement** | The attempt to execute a deep link through this API, whose filter has been registered by an associated local client, shall only be completed successfully if the associated DTV service is currently selected. Otherwise, when on form (1), the error code 403 shall be returned (…)   |
| **Test Case IDs** | ST3\_C\_TC\_047\_04000\_0010 |

| Test Assertion ID | ST3\_C\_TA\_047\_041 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Clause C.6.7.5.3.2 |
| **Target** | Error executing a target app without the associated DTV service currently selected.   |
| **Normative statement** | The attempt to execute a target app through this API, whose filter has been registered by an associated local client, shall only be completed successfully if the associated DTV service is currently selected. Otherwise, when on form (2), the error 305 shall be returned (…)   |
| **Test Case IDs** | ST3\_C\_TC\_047\_04100\_0010 |

| Test Assertion ID | ST3\_C\_TA\_047\_042 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Table C.45   |
| **Target** | No target application registered for the current query  |
| **Normative statement** | (Request format)  http\://\<host\>/tv3/deep-link/\<target-id\>    (Type of operation)  GET    (Description)  This API offers a standardized form that allows a target application, once activated from a customized URL, to obtain the value of this last URL.  Thus, during its initialization, the application can handle a deep link action to be undertaken.    (Possible error codes)  **101: If \<target-id\> does not correspond to a registered target application**  |
| **Test Case IDs** | ST3\_C\_TC\_047\_04200\_0010 |

| Test Assertion ID | ST3\_C\_TA\_047\_043 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Table C.45   |
| **Target** | Call from a non-local client does not match the specified search  |
| **Normative statement** | (Request format)  http\://\<host\>/tv3/deep-link/\<target-id\>    (Type of operation)  GET    (Description)  This API offers a standardized form that allows a target application, once activated from a customized URL, to obtain the value of this last URL.  Thus, during its initialization, the application can handle a deep link action to be undertaken.    (Possible error codes)  **106: If invoked from a non-local client (…) that does not correspond to the specified \<target-id\>**  |
| **Test Case IDs** | ST3\_C\_TC\_047\_04300\_0010 |

| Test Assertion ID | ST3\_C\_TA\_047\_044 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Table C.45   |
| **Target** | Runtime environment call does not match the specified search   |
| **Normative statement** | (Request format)  http\://\<host\>/tv3/deep-link/\<target-id\>    (Type of operation)  GET    (Description)  This API offers a standardized form that allows a target application, once activated from a customized URL, to obtain the value of this last URL.  Thus, during its initialization, the application can handle a deep link action to be undertaken.    (Possible error codes)  **106: If invoked from a (…) runtime environment that does not correspond to the specified \<target-id\>**  |
| **Test Case IDs** | ST3\_C\_TC\_047\_04400\_0010 ST3\_C\_TC\_047\_044\_002 |

| Test Assertion ID | ST3\_C\_TA\_047\_045 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Table C.45   |
| **Target** | Issue with accessToken  |
| **Normative statement** | (Request format)  http\://\<host\>/tv3/deep-link/\<target-id\>    (Type of operation)  GET    (Description)  This API offers a standardized form that allows a target application, once activated from a customized URL, to obtain the value of this last URL.  Thus, during its initialization, the application can handle a deep link action to be undertaken.    (Possible error codes) **107: If invoked from a stand-alone local client and the accessToken is omitted, invalid or has expired.** |
| **Test Case IDs** | ST3\_C\_TC\_047\_04500\_0010 ST3\_C\_TC\_047\_045\_002 ST3\_C\_TC\_047\_045\_003 |

| Test Assertion ID | ST3\_C\_TA\_047\_046 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Table C.45   |
| **Target** | Absence of prior app activation via deep link during the active session   |
| **Normative statement** | (Request format)  http\://\<host\>/tv3/deep-link/\<target-id\>    (Type of operation)  GET    (Description)  This API offers a standardized form that allows a target application, once activated from a customized URL, to obtain the value of this last URL.  Thus, during its initialization, the application can handle a deep link action to be undertaken.    (Possible error codes)  **404: If there is no register of the activation of this target application using a URL with a deep link during the current use session** |
| **Test Case IDs** | ST3\_C\_TC\_047\_04600\_0010 |

| Test Assertion ID | ST3\_C\_TA\_047\_047 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Clause C.6.7.6.2   |
| **Target** | Querying a deep link registered via other methods (optional)   |
| **Normative statement** |  (…) it is possible that an application, when initialized by other means not specified in this Annex (…), may also access API C.6.7.6 looking for a URL, with data other than a targetId generated by TV 3.0 WebServices (…). Therefore, if there is proper integration between TV 3.0 WebServices and the PRP, it is possible that this query returns the corresponding URL, even if it comes from a filter not registered via API C.6.7.3 (…)   |
| **Test Case IDs** | ST3\_C\_TC\_047\_04700\_0010 |

| Test Assertion ID | ST3\_C\_TA\_047\_048 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Clause C.6.7.6.3   |
| **Target** | Accessing a deep link that has already been removed   |
| **Normative statement** | Once the activated deep links are queried and consumed by the URI, the entry of the last activated deep link queried is removed from the TV 3.0 WebServices registers, so that subsequent calls to the query API for this same deep link return the error code 404\.   |
| **Test Case IDs** | ST3\_C\_TC\_047\_04800\_0010 |

| Test Assertion ID | ST3\_C\_TA\_047\_049 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Clause C.6.7.6.3   |
| **Target** | Volatile storage of registered deep links   |
| **Normative statement** | The deep link call log shall be stored in volatile memory, so that if the TV 3.0 receiver is turned off, the current usage session shall be terminated and the called deep link logs shall be discarded.     |
| **Test Case IDs** | ST3\_C\_TC\_047\_04900\_0010 |

| Test Assertion ID | ST3\_C\_NA\_047\_001 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Clause C.6.7.3.4   |
| **Target** | Formal definitions for "canonicalName"   |
| **Normative statement** | The following formal definitions for the "canonicalName" field apply:  a) it is the form in which the operating system uniquely identifies a local stand-alone client;  b) its format is defined by the operating system;   c) it shall not be self-generated by the client, but rather used from a registry in the operating system;  d) its value shall remain constant throughout the lifecycle of the local stand-alone client while installed.  |
| **Test Case IDs** | ST3\_C\_TC\_047\_000\_000 |

| Test Assertion ID | ST3\_C\_NA\_047\_002 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Clause C.6.7.3.5   |
| **Target** | Conflict management for local stand-alone clients   |
| **Normative statement** | If the filter registration is not possible due to a failure in accessing platform or operating system resources, this shall cause a return with error 200\.  |
| **Test Case IDs** | ST3\_C\_TC\_047\_000\_000 |

| Test Assertion ID | ST3\_C\_NA\_047\_003 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Clause C.6.7.4.3   |
| **Target** | Optional fields in JSON   |
| **Normative statement** | It is optional for the TV 3.0 receiver to include the following fields in the JSON returned by the API listing the installed target applications:  \- "displayName";  \- "running"; and  \- "priority"   |
| **Test Case IDs** | ST3\_C\_TC\_047\_000\_000 |

| Test Assertion ID | ST3\_C\_NA\_047\_004 |
| :---- | :---- |
| **References** | ABNT NBR 25608, Table C.44   |
| **Target** | Missing required resources to execute target application   |
| **Normative statement** | (Request format)  http(s)://\<host\>/tv3/target-apps    (Type of operation)  POST    (Description)  This API allows (1) activation of a target application from a customized URL (which may contain the deep link action to be undertaken), or (2) alter the state and/or priority of a target application using its "targetId".    (Possible error codes)  **200: If the platform resources required for running the target application are not present (for example, insufficient memory).**   |
| **Test Case IDs** | ST3\_C\_TC\_047\_000\_000 |

