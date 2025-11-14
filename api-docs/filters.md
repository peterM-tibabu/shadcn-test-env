# Complete API Filters Contract

Comprehensive documentation for all filter endpoints in compliance_360 system.

---

## 📋 Endpoints Overview

| Endpoint | Function | Filters | Pagination | Auth |
|----------|----------|---------|-----------|------|
| Health Professionals | `get_health_professionals` | 9 | Yes | Required |
| Professional Licenses | `get_professional_licenses` | 6 | Yes | No |
| Health Facilities | `get_health_facilities` | 5 | Yes | Required |
| Facility Licenses | `get_health_facility_licenses` | 6 | Yes | Required |
| Affiliations | NOT IMPLEMENTED | - | - | - |

---

## 1. Health Professionals Endpoint

**URL:** `/api/method/compliance_360.api.license_management.health_professional.get_health_professionals`

**Method:** GET/POST

**Authentication:** Required (X-HIE-AGENT header)

### Available Filters

| Filter | Parameter | Type | Description | Example |
|--------|-----------|------|-------------|---------|
| License Number | `license_number` | string | License reference number | `LIC-2024-001` |
| Identification Number | `identification_number` | string | ID number (passport, national ID) | `12345678` |
| Registration Number | `registration_number` | string | Professional registration number | `REG-2024-001` |
| Identification Type | `identification_type` | string | Type of ID (Passport, National ID) | `Passport` |
| First Name | `first_name` | string | Professional's first name | `John` |
| Middle Name | `middle_name` | string | Professional's middle name | `Michael` |
| Last Name | `last_name` | string | Professional's last name | `Doe` |
| License Status | `license_status` | string | License status (Approved, Denied, Expired, etc.) | `Approved` |
| Is Archived | `is_archived` | boolean | Filter archived records | `false` |

### Pagination Parameters

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `page` | integer | 1 | Page number |
| `page_size` | integer | 5 | Records per page |

### Optional Parameters

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `minimize` | boolean | false | Return minimal data |
| `debug_mode` | boolean | false | Skip encryption |

### Request Example

```bash
curl -X GET "http://localhost:8000/api/method/compliance_360.api.license_management.health_professional.get_health_professionals?first_name=John&license_status=Approved&page=1&page_size=10" \
  -H "X-HIE-AGENT: agent-001"
```

### Response Example

```json
{
  "status": "success",
  "data": [
    {
      "license_number": "LIC-2024-001",
      "registration_number": "REG-2024-001",
      "first_name": "John",
      "last_name": "Doe",
      "license_status": "Approved",
      "is_archived": false
    }
  ],
  "pagination": {
    "current_page": 1,
    "page_size": 10,
    "start": 0,
    "end": 1,
    "count": 1
  }
}
```

---

## 2. Professional Licenses Endpoint

**URL:** `/api/method/compliance_360.api.license_management.professional_license.get_professional_licenses`

**Method:** GET/POST

**Authentication:** Not Required

### Available Filters

| Filter | Parameter | Type | Description | Example |
|--------|-----------|------|-------------|---------|
| License Number | `license_number` | string | License ID | `LIC-2024-001` |
| Identification Number | `identification_number` | string | Professional's ID number | `12345678` |
| License Status | `license_status` | string | License status | `Approved` |
| Is Archived | `is_archived` | boolean | Filter archived licenses | `false` |
| Payment Status | `payment_status` | string | Payment status | `Paid` |
| Registration Number | `registration_number` | string | Professional registration number | `REG-2024-001` |

### Pagination Parameters

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `page` | integer | 1 | Page number |
| `page_size` | integer | 5 | Records per page |

### Request Example

```bash
curl -X GET "http://localhost:8000/api/method/compliance_360.api.license_management.professional_license.get_professional_licenses?license_status=Approved&page=1&page_size=10"
```

### Response Example

```json
{
  "status": "success",
  "data": [
    {
      "license_number": "LIC-2024-001",
      "registration_number": "REG-2024-001",
      "license_type": "Professional",
      "license_status": "Approved",
      "payment_status": "Paid",
      "is_archived": false
    }
  ],
  "pagination": {
    "current_page": 1,
    "page_size": 10,
    "start": 0,
    "end": 1,
    "count": 1
  }
}
```

---

## 3. Health Facilities Endpoint

**URL:** `/api/method/compliance_360.api.license_management.health_facility.get_health_facilities`

**Method:** GET/POST

**Authentication:** Required (X-HIE-AGENT header)

### Available Filters

| Filter | Parameter | Type | Description | Example |
|--------|-----------|------|-------------|---------|
| Facility ID | `facility_id` | string | HIE facility ID | `FAC-2024-001` |
| Facility Name | `facility_name` | string | Name of facility | `City Hospital` |
| License ID | `id` | string | License ID | `LIC-2024-001` |
| License Status | `status` | string | License status | `Approved` |
| Is Archived | `is_archived` | boolean | Filter archived facilities | `false` |

### Pagination Parameters

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `page` | integer | 1 | Page number |
| `page_size` | integer | 5 | Records per page |

### Optional Parameters

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `minimize` | boolean | false | Return minimal data |
| `debug_mode` | boolean | false | Skip encryption |

### Request Example

```bash
curl -X GET "http://localhost:8000/api/method/compliance_360.api.license_management.health_facility.get_health_facilities?facility_name=City%20Hospital&status=Approved&page=1&page_size=10" \
  -H "X-HIE-AGENT: agent-001"
```

### Response Example

```json
{
  "status": "success",
  "data": [
    {
      "facility_name": "City Hospital",
      "facility_id": "FAC-2024-001",
      "license_number": "LIC-2024-001",
      "license_status": "Approved",
      "is_archived": false
    }
  ],
  "pagination": {
    "current_page": 1,
    "page_size": 10,
    "start": 0,
    "end": 1,
    "count": 1
  }
}
```

---

## 4. Facility Licenses Endpoint

**URL:** `/api/method/compliance_360.api.license_management.facility_license.get_health_facility_licenses`

**Method:** GET/POST

**Authentication:** Required (X-HIE-AGENT header)

### Available Filters

| Filter | Parameter | Type | Description | Example |
|--------|-----------|------|-------------|---------|
| Facility Code | `facility_code` | string | Facility code | `FAC-CODE-001` |
| Facility Name | `facility_name` | string | Facility name | `City Hospital` |
| License ID | `id` | string | License ID | `LIC-2024-001` |
| License Status | `status` | string | License status | `Approved` |
| Registration Number | `registration_number` | string | Facility registration number | `REG-2024-001` |
| Is Archived | `is_archived` | boolean | Filter archived licenses | `false` |

### Pagination Parameters

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `page` | integer | 1 | Page number |
| `page_size` | integer | 5 | Records per page |

### Optional Parameters

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `minimize` | boolean | false | Return minimal data |
| `debug_mode` | boolean | false | Skip encryption |

### Request Example

```bash
curl -X GET "http://localhost:8000/api/method/compliance_360.api.license_management.facility_license.get_health_facility_licenses?facility_name=City%20Hospital&status=Approved&page=1&page_size=10" \
  -H "X-HIE-AGENT: agent-001"
```

### Response Example

```json
{
  "status": "success",
  "data": [
    {
      "facility_name": "City Hospital",
      "facility_id": "FAC-2024-001",
      "license_number": "LIC-2024-001",
      "category": "Hospital",
      "owner": "Government",
      "facility_type": "Public",
      "payment_status": "Paid",
      "status": "Approved",
      "is_archived": false
    }
  ],
  "pagination": {
    "current_page": 1,
    "page_size": 10,
    "start": 0,
    "end": 1,
    "count": 1
  }
}
```

---

## 5. Affiliations Endpoint

**Status:** ❌ **NOT IMPLEMENTED AS LIST ENDPOINT**

**Current Implementation:** Only `save_affiliations` (CREATE/UPDATE) endpoint exists

**URL:** `/api/method/compliance_360.api.license_management.create_affiliations.save_affiliations`

**Method:** POST

**Authentication:** Not explicitly required in code

### Current Functionality

- Creates or updates Professional Affiliations
- Links Professional Records to Facility Records
- Supports nested object creation

### Recommendation

To implement a list/filter endpoint for affiliations, create:

```python
@frappe.whitelist()
def get_affiliations(**kwargs):
    """
    Fetch professional affiliations with filters
    """
    # Filters needed:
    # - health_worker (professional registration number)
    # - health_facility (facility ID)
    # - affiliation_status (Active, Inactive)
    # - employment_type (Full-time, Part-time, etc.)
    # - start_date (date range)
    # - end_date (date range)
```

---

## Common Supported Values

### License Status Values

- `Approved`
- `Denied`
- `Expired`
- `In Review`
- `Suspended`
- `Info Requested`
- `Renewal Reviewed`

### Payment Status Values

- `Paid`
- `Pending`
- `Overdue`

### Identification Types

- `Passport`
- `National ID`
- `Driver's License`

---

## Error Responses

### 400 Bad Request

```json
{
  "status": "error",
  "message": "Invalid filter value"
}
```

### 401 Unauthorized

```json
{
  "status": "error",
  "message": "Failed to authorize the request."
}
```

### 417 Expectation Failed

```json
{
  "status": "error",
  "message": "Failed to Fetch [Resource]."
}
```

### 500 Internal Server Error

```json
{
  "status": "error",
  "message": "Unexpected error occurred. Please try again!"
}
```

---

## Best Practices

1. **Always include X-HIE-AGENT** for endpoints requiring authentication
2. **Use pagination** to avoid fetching large datasets
3. **Combine filters** for more specific results
4. **Handle null values** in responses
5. **Cache results** when appropriate
6. **Use debug_mode=1** only in development
7. **Check pagination.count** for total records

---

## TypeScript SDK Example

```typescript
interface FilterOptions {
  [key: string]: string | number | boolean;
}

class ComplianceAPI {
  async getHealthProfessionals(filters: FilterOptions) {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      params.append(key, String(value));
    });
    
    const response = await fetch(
      `/api/method/compliance_360.api.license_management.health_professional.get_health_professionals?${params}`,
      { headers: { 'X-HIE-AGENT': 'agent-001' } }
    );
    return response.json();
  }
}
```

---

## Related Documentation

- Dashboard Metrics: `dashboard_metrics.md`
- Error Handling: `error_response_schema.md`
- Implementation Examples: `../documents/IMPLEMENTATION_EXAMPLES.md`

---

**Last Updated:** November 6, 2025  
**Status:** Complete (Affiliations list endpoint not yet implemented)

