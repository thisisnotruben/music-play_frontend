import { PlaylistControllerApi, type AddTrackToPlaylistRequest, type CreatePlaylistRequest, type DeletePlaylistRequest, type DeleteTrackFromPlaylistRequest, type EditPlaylistRequest, type GetSearch200ResponseInner, type PlaylistDto } from '@/scripts/api';
import { config, TYPE_PLAYLIST } from '@/scripts/shared';
import { defineStore, storeToRefs } from 'pinia';
import { ref } from 'vue';
import { useDisplayStore } from './display';


export const usePlaylistStore = defineStore('playlist', () => {

    const displayStore = useDisplayStore();
    const { selectedPlayList, selectedAlbumPlaylist } = storeToRefs(displayStore);

    const api = new PlaylistControllerApi(config);
    const playlists = ref<GetSearch200ResponseInner[]>();

    async function init(): Promise<boolean> {
        await setPlaylists();
        return true;
    }

    async function setPlaylists() {
        playlists.value = await api.getPlaylists() as GetSearch200ResponseInner[];
    }

    function getPlaylistById(playlistId: number): PlaylistDto {
        return playlists.value?.filter(p => (p as PlaylistDto).id == playlistId).at(0)!;
    }

    async function createPlaylist(requestParameters: CreatePlaylistRequest) {
        let temp = playlists.value;
        temp?.push(await api.createPlaylist(requestParameters));
        playlists.value = temp;
        _refreshSelectedPlaylist();
    }

    async function editPlaylist(requestParameters: EditPlaylistRequest) {
        let temp = playlists.value?.filter(p => p.id != requestParameters.playlistId);
        temp?.push(await api.editPlaylist(requestParameters));
        playlists.value = temp;
        _refreshSelectedPlaylist();
    }

    async function deletePlaylist(requestParameters: DeletePlaylistRequest) {
        await api.deletePlaylist(requestParameters);
        playlists.value = playlists.value?.filter(p => p.id != requestParameters.playlistId);
        _refreshSelectedPlaylist();
    }

    async function addTrackToPlaylist(requestParameters: AddTrackToPlaylistRequest) {
        await api.addTrackToPlaylist(requestParameters)
        await setPlaylists();
        _refreshSelectedPlaylist();
    }

    async function deleteTrackFromPlaylist(requestParameters: DeleteTrackFromPlaylistRequest) {
        await api.deleteTrackFromPlaylist(requestParameters);
        await setPlaylists();
        _refreshSelectedPlaylist();
    }

    function _refreshSelectedPlaylist() {
        if (selectedPlayList != undefined) {
            selectedPlayList.value = playlists.value?.filter(p => p.id == selectedPlayList.value?.id).pop();
        }
        if (selectedAlbumPlaylist != undefined && selectedAlbumPlaylist.value?.type == TYPE_PLAYLIST) {
            selectedAlbumPlaylist.value = playlists.value?.filter(p => p.id == selectedAlbumPlaylist.value?.id).pop();
        }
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