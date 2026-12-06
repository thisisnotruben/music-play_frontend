import type { AlbumDto, ArtistDto, PlaylistDto, TrackDto } from "@/scripts/api";
import { TYPE_ALBUM, TYPE_ARTIST, TYPE_PLAYLIST, TYPE_TRACK } from "@/scripts/shared";
import { defineStore } from "pinia";
import { ref } from "vue";
import { useExploreStore } from "./explore";
import { usePlayerStore } from "./player";


export const useDisplayStore = defineStore('display', () => {

    const exploreStore = useExploreStore();
    const playerStore = usePlayerStore();

    const selectedArtist = ref<ArtistDto | undefined>(undefined);
    const selectedAlbum = ref<AlbumDto | undefined>(undefined);
    const selectedAlbumPlaylist = ref<AlbumDto | PlaylistDto | undefined>(undefined);
    const selectedPlayList = ref<PlaylistDto | undefined>(undefined);

    async function display(dto: ArtistDto | AlbumDto | PlaylistDto | TrackDto) {
        switch (dto.type) {
            case TYPE_ARTIST:
                selectedArtist.value = dto as ArtistDto;
                break;
            case TYPE_ALBUM:
                selectedAlbum.value = dto as AlbumDto;
                selectedAlbumPlaylist.value = dto as AlbumDto;
                break;
            case TYPE_PLAYLIST:
                selectedPlayList.value = dto as PlaylistDto;
                selectedAlbumPlaylist.value = dto as PlaylistDto;
                break;
            case TYPE_TRACK:
                console.log(dto)
                console.log(dto as TrackDto)
                let album = await exploreStore.getAlbumById({ albumId: (dto as TrackDto).albumId! });
                console.log(album)
                let artist = await exploreStore.getArtistById({ artistId:  album.artistId! });
                console.log(artist)

                selectedArtist.value = artist;
                selectedAlbum.value = album;
                selectedAlbumPlaylist.value = album;
                playerStore.play(dto, album);
                break;
        }
    }

    return {
        selectedArtist,
        selectedAlbum,
        selectedAlbumPlaylist,
        selectedPlayList,
        display,
    }
});