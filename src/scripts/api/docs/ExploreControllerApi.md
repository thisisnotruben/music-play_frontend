# ExploreControllerApi

All URIs are relative to *http://music-play-backend-demo.rarlog.me*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**getAlbum**](ExploreControllerApi.md#getalbum) | **GET** /api/v1/explore/album | Get album |
| [**getAlbums**](ExploreControllerApi.md#getalbums) | **GET** /api/v1/explore/albums | Get all albums from artist |
| [**getArtist**](ExploreControllerApi.md#getartist) | **GET** /api/v1/explore/artist | Get artist |
| [**getArtists**](ExploreControllerApi.md#getartists) | **GET** /api/v1/explore/artists | Get all artists |
| [**getTracks**](ExploreControllerApi.md#gettracks) | **GET** /api/v1/explore/tracks | Get all tracks from album |



## getAlbum

> AlbumDto getAlbum(albumId)

Get album

### Example

```ts
import {
  Configuration,
  ExploreControllerApi,
} from '';
import type { GetAlbumRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: BearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ExploreControllerApi(config);

  const body = {
    // number
    albumId: 56,
  } satisfies GetAlbumRequest;

  try {
    const data = await api.getAlbum(body);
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
| **albumId** | `number` |  | [Defaults to `undefined`] |

### Return type

[**AlbumDto**](AlbumDto.md)

### Authorization

[BearerAuth](../README.md#BearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`, `*/*`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **404** | Album not found |  -  |
| **400** | Bad Request |  -  |
| **200** | Ok |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getAlbums

> Array&lt;AlbumDto&gt; getAlbums(artistId)

Get all albums from artist

### Example

```ts
import {
  Configuration,
  ExploreControllerApi,
} from '';
import type { GetAlbumsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: BearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ExploreControllerApi(config);

  const body = {
    // number
    artistId: 56,
  } satisfies GetAlbumsRequest;

  try {
    const data = await api.getAlbums(body);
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
| **artistId** | `number` |  | [Defaults to `undefined`] |

### Return type

[**Array&lt;AlbumDto&gt;**](AlbumDto.md)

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


## getArtist

> ArtistDto getArtist(artistId)

Get artist

### Example

```ts
import {
  Configuration,
  ExploreControllerApi,
} from '';
import type { GetArtistRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: BearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ExploreControllerApi(config);

  const body = {
    // number
    artistId: 56,
  } satisfies GetArtistRequest;

  try {
    const data = await api.getArtist(body);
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
| **artistId** | `number` |  | [Defaults to `undefined`] |

### Return type

[**ArtistDto**](ArtistDto.md)

### Authorization

[BearerAuth](../README.md#BearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`, `*/*`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **404** | Artist not found |  -  |
| **400** | Bad Request |  -  |
| **200** | Ok |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getArtists

> Array&lt;ArtistDto&gt; getArtists()

Get all artists

### Example

```ts
import {
  Configuration,
  ExploreControllerApi,
} from '';
import type { GetArtistsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: BearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ExploreControllerApi(config);

  try {
    const data = await api.getArtists();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

This endpoint does not need any parameter.

### Return type

[**Array&lt;ArtistDto&gt;**](ArtistDto.md)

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


## getTracks

> Array&lt;TrackDto&gt; getTracks(albumId)

Get all tracks from album

### Example

```ts
import {
  Configuration,
  ExploreControllerApi,
} from '';
import type { GetTracksRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: BearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ExploreControllerApi(config);

  const body = {
    // number
    albumId: 56,
  } satisfies GetTracksRequest;

  try {
    const data = await api.getTracks(body);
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
| **albumId** | `number` |  | [Defaults to `undefined`] |

### Return type

[**Array&lt;TrackDto&gt;**](TrackDto.md)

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

