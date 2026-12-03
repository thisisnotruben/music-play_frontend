
# AlbumDto


## Properties

Name | Type
------------ | -------------
`type` | string
`id` | number
`name` | string
`image` | string
`artistId` | number

## Example

```typescript
import type { AlbumDto } from ''

// TODO: Update the object below with actual values
const example = {
  "type": null,
  "id": null,
  "name": null,
  "image": null,
  "artistId": null,
} satisfies AlbumDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as AlbumDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


