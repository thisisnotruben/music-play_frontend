import { ExploreControllerApi, type AlbumDto, type ArtistDto, type GetAlbumRequest, type GetAlbumsRequest, type GetArtistRequest, type GetTracksRequest, type GetSearch200ResponseInner } from '@/scripts/api';
import { config } from '@/scripts/shared';
import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useExploreStore = defineStore('explore', () => {

    const api = new ExploreControllerApi(config);
    const artists = ref<GetSearch200ResponseInner[]>();

    async function init(): Promise<boolean> {
        artists.value = await api.getArtists() as GetSearch200ResponseInner[];
        return true;
    }

    async function getAlbums(requestParameters: GetAlbumsRequest) {
        return await api.getAlbums(requestParameters);
    }

    async function getAlbumById(requestParameters: GetAlbumRequest): Promise<AlbumDto> {
        return await api.getAlbum(requestParameters);
    }

    async function getTracks(requestParameters: GetTracksRequest) {
        return await api.getTracks(requestParameters);
    }

    async function getArtistById(requestParameters: GetArtistRequest): Promise<ArtistDto> {
        return await api.getArtist(requestParameters);
    }

    return {
        artists,
        init,
        getAlbums,
        getAlbumById,
        getTracks,
        getArtistById,
    }
});