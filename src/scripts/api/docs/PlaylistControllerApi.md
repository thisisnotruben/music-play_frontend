# PlaylistControllerApi

All URIs are relative to *http://music-play-backend-demo.rarlog.me*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**addTrackToPlaylist**](PlaylistControllerApi.md#addtracktoplaylist) | **PUT** /api/v1/playlist/track | Add track to playlist |
| [**createPlaylist**](PlaylistControllerApi.md#createplaylist) | **POST** /api/v1/playlist | Create a playlist |
| [**deletePlaylist**](PlaylistControllerApi.md#deleteplaylist) | **DELETE** /api/v1/playlist | Delete a playlist |
| [**deleteTrackFromPlaylist**](PlaylistControllerApi.md#deletetrackfromplaylist) | **DELETE** /api/v1/playlist/track | Delete track from playlist |
| [**editPlaylist**](PlaylistControllerApi.md#editplaylist) | **PUT** /api/v1/playlist | Edits a playlist |
| [**getPlaylists**](PlaylistControllerApi.md#getplaylists) | **GET** /api/v1/playlist | Get all playlists from user |



## addTrackToPlaylist

> TrackDto addTrackToPlaylist(trackId, playlistId)

Add track to playlist

### Example

```ts
import {
  Configuration,
  PlaylistControllerApi,
} from '';
import type { AddTrackToPlaylistRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: BearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new PlaylistControllerApi(config);

  const body = {
    // number
    trackId: 56,
    // number
    playlistId: 56,
  } satisfies AddTrackToPlaylistRequest;

  try {
    const data = await api.addTrackToPlaylist(body);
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
| **trackId** | `number` |  | [Defaults to `undefined`] |
| **playlistId** | `number` |  | [Defaults to `undefined`] |

### Return type

[**TrackDto**](TrackDto.md)

### Authorization

[BearerAuth](../README.md#BearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`, `*/*`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **404** | Track or Playlist not found |  -  |
| **400** | Bad Request |  -  |
| **201** | Ok |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## createPlaylist

> PlaylistDto createPlaylist(playlistName, isLocalImage, file)

Create a playlist

### Example

```ts
import {
  Configuration,
  PlaylistControllerApi,
} from '';
import type { CreatePlaylistRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: BearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new PlaylistControllerApi(config);

  const body = {
    // string
    playlistName: playlistName_example,
    // boolean
    isLocalImage: true,
    // Blob (optional)
    file: BINARY_DATA_HERE,
  } satisfies CreatePlaylistRequest;

  try {
    const data = await api.createPlaylist(body);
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
| **playlistName** | `string` |  | [Defaults to `undefined`] |
| **isLocalImage** | `boolean` |  | [Defaults to `undefined`] |
| **file** | `Blob` |  | [Optional] [Defaults to `undefined`] |

### Return type

[**PlaylistDto**](PlaylistDto.md)

### Authorization

[BearerAuth](../README.md#BearerAuth)

### HTTP request headers

- **Content-Type**: `multipart/form-data`
- **Accept**: `application/json`, `*/*`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **404** | User not found |  -  |
| **400** | Bad Request |  -  |
| **201** | Ok |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## deletePlaylist

> deletePlaylist(playlistId)

Delete a playlist

### Example

```ts
import {
  Configuration,
  PlaylistControllerApi,
} from '';
import type { DeletePlaylistRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: BearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new PlaylistControllerApi(config);

  const body = {
    // number
    playlistId: 56,
  } satisfies DeletePlaylistRequest;

  try {
    const data = await api.deletePlaylist(body);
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
| **playlistId** | `number` |  | [Defaults to `undefined`] |

### Return type

`void` (Empty response body)

### Authorization

[BearerAuth](../README.md#BearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`, `*/*`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **404** | User or Playlist not found |  -  |
| **400** | Bad Request |  -  |
| **204** | Ok |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## deleteTrackFromPlaylist

> deleteTrackFromPlaylist(trackId, playlistId)

Delete track from playlist

### Example

```ts
import {
  Configuration,
  PlaylistControllerApi,
} from '';
import type { DeleteTrackFromPlaylistRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: BearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new PlaylistControllerApi(config);

  const body = {
    // number
    trackId: 56,
    // number
    playlistId: 56,
  } satisfies DeleteTrackFromPlaylistRequest;

  try {
    const data = await api.deleteTrackFromPlaylist(body);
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
| **trackId** | `number` |  | [Defaults to `undefined`] |
| **playlistId** | `number` |  | [Defaults to `undefined`] |

### Return type

`void` (Empty response body)

### Authorization

[BearerAuth](../README.md#BearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`, `*/*`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **404** | Track or Playlist not found |  -  |
| **400** | Bad Request |  -  |
| **204** | Ok |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## editPlaylist

> PlaylistDto editPlaylist(playlistId, isLocalImage, newName, file)

Edits a playlist

### Example

```ts
import {
  Configuration,
  PlaylistControllerApi,
} from '';
import type { EditPlaylistRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: BearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new PlaylistControllerApi(config);

  const body = {
    // number
    playlistId: 56,
    // boolean
    isLocalImage: true,
    // string (optional)
    newName: newName_example,
    // Blob (optional)
    file: BINARY_DATA_HERE,
  } satisfies EditPlaylistRequest;

  try {
    const data = await api.editPlaylist(body);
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
| **playlistId** | `number` |  | [Defaults to `undefined`] |
| **isLocalImage** | `boolean` |  | [Defaults to `undefined`] |
| **newName** | `string` |  | [Optional] [Defaults to `undefined`] |
| **file** | `Blob` |  | [Optional] [Defaults to `undefined`] |

### Return type

[**PlaylistDto**](PlaylistDto.md)

### Authorization

[BearerAuth](../README.md#BearerAuth)

### HTTP request headers

- **Content-Type**: `multipart/form-data`
- **Accept**: `application/json`, `*/*`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **404** | User or playlist not found |  -  |
| **400** | Bad Request |  -  |
| **201** | Ok |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getPlaylists

> Array&lt;PlaylistDto&gt; getPlaylists()

Get all playlists from user

### Example

```ts
import {
  Configuration,
  PlaylistControllerApi,
} from '';
import type { GetPlaylistsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: BearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new PlaylistControllerApi(config);

  try {
    const data = await api.getPlaylists();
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

[**Array&lt;PlaylistDto&gt;**](PlaylistDto.md)

### Authorization

[BearerAuth](../README.md#BearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`, `*/*`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **404** | User not found |  -  |
| **400** | Bad Request |  -  |
| **200** | Ok |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

