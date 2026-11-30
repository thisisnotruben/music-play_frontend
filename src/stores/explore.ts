import { ExploreControllerApi, type AlbumDto, type ArtistDto, type GetAlbumsRequest, type GetTracksRequest, type SearchResultDto, type TrackDto } from '@/scripts/api';
import { config } from '@/scripts/shared';
import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useExploreStore = defineStore('explore', () => {

    const api = new ExploreControllerApi(config);
    const artists = ref<SearchResultDto[]>();

    async function init(): Promise<boolean> {
        artists.value = await api.getArtists() as SearchResultDto[];
        return true;
    }

    async function getAlbums(requestParameters: GetAlbumsRequest) {
        return await api.getAlbums(requestParameters);
    }

    async function getTracks(requestParameters: GetTracksRequest) {
        return await api.getTracks(requestParameters);
    }

    return {
        artists,
        init,
        getAlbums,
        getTracks,
    }
});