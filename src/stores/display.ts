import type { AlbumDto, ArtistDto, PlaylistDto } from "@/scripts/api";
import { TYPE_ALBUM, TYPE_ARTIST, TYPE_PLAYLIST } from "@/scripts/shared";
import { defineStore } from "pinia";
import { ref } from "vue";


export const useDisplayStore = defineStore('display', () => {

    const selectedArtist = ref<ArtistDto | undefined>(undefined);
    const selectedAlbum = ref<AlbumDto | undefined>(undefined);
    const selectedAlbumPlaylist = ref<AlbumDto | PlaylistDto | undefined>(undefined);
    const selectedPlayList = ref<PlaylistDto | undefined>(undefined);

    function display(dto: ArtistDto | AlbumDto | PlaylistDto) {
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