import { PlaylistControllerApi, type AddTrackToPlaylistRequest, type CreatePlaylistRequest, type DeletePlaylistRequest, type DeleteTrackFromPlaylistRequest, type EditPlaylistRequest, type PlaylistDto, type SearchResultDto } from '@/scripts/api';
import { config } from '@/scripts/shared';
import { defineStore } from 'pinia';
import { ref } from 'vue';


export const usePlaylistStore = defineStore('playlist', () => {

    const api = new PlaylistControllerApi(config);
    const playlists = ref<SearchResultDto[]>();

    async function init(): Promise<boolean> {
        await setPlaylists();
        return true;
    }
    
    async function setPlaylists() {
        playlists.value = await api.getPlaylists() as SearchResultDto[];
    }

    function getPlaylistById(playlistId: number): PlaylistDto {
        return playlists.value?.filter(p => (p as PlaylistDto).id == playlistId).at(0)!;
    }

    async function createPlaylist(requestParameters: CreatePlaylistRequest) {
        await api.createPlaylist(requestParameters);
        setPlaylists();
    }

    async function editPlaylist(requestParameters: EditPlaylistRequest) {
        await api.editPlaylist(requestParameters);
        setPlaylists();
    }

    async function deletePlaylist(requestParameters: DeletePlaylistRequest) {
        await api.deletePlaylist(requestParameters);
        setPlaylists();
    }

    async function addTrackToPlaylist(requestParameters: AddTrackToPlaylistRequest) {
        await api.addTrackToPlaylist(requestParameters);
        setPlaylists();
    }

    async function deleteTrackFromPlaylist(requestParameters: DeleteTrackFromPlaylistRequest) {
        await api.deleteTrackFromPlaylist(requestParameters);
        setPlaylists();
    }

    return {
        playlists,
        init,
        getPlaylistById,
        createPlaylist,
        editPlaylist,
        deletePlaylist,
        addTrackToPlaylist,
        deleteTrackFromPlaylist,
    };
});