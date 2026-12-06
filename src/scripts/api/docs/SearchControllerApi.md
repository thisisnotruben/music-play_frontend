# SearchControllerApi

All URIs are relative to *http://music-play-backend-demo.rarlog.me*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**getSearch**](SearchControllerApi.md#getsearch) | **GET** /api/v1/search | Search for artist/album/track name with filters |



## getSearch

> Array&lt;GetSearch200ResponseInner&gt; getSearch(query, filter)

Search for artist/album/track name with filters

### Example

```ts
import {
  Configuration,
  SearchControllerApi,
} from '';
import type { GetSearchRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: BearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SearchControllerApi(config);

  const body = {
    // string
    query: query_example,
    // Array<string> (optional)
    filter: ...,
  } satisfies GetSearchRequest;

  try {
    const data = await api.getSearch(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **query** | `string` |  | [Defaults to `undefined`] |
| **filter** | `Array<string>` |  | [Optional] |

### Return type

[**Array&lt;GetSearch200ResponseInner&gt;**](GetSearch200ResponseInner.md)

### Authorization

[BearerAuth](../README.md#BearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `*/*`, `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **404** | Not Found |  -  |
| **400** | Bad Request |  -  |
| **200** | Ok |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

