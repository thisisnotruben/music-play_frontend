<script setup lang="ts">
import CreateEditPlaylistDialog from '@/components/CreateEditPlaylistDialog.vue';
import type { PlaylistDto, TrackDto } from '@/scripts/api/index.ts';
import { capitalize, formatPlaybackTime, getTracks, TYPE_PLAYLIST } from '@/scripts/shared.ts';
import { useDisplayStore } from '@/stores/display';
import { usePlayerStore } from '@/stores/player';
import { usePlaylistStore } from '@/stores/playlist.ts';
import { CircleMinus, CirclePlus, CircleX, Clock, DiscAlbum, FolderPen, FolderX, Hash, Pause, Play, Shuffle } from '@lucide/vue';
import { storeToRefs } from 'pinia';
import { ref, watch } from 'vue';
import SearchDialog from './SearchDialog.vue';


const playlistStore = usePlaylistStore();
const playerStore = usePlayerStore();
const displayStore = useDisplayStore();

const { selectedAlbumPlaylist } = storeToRefs(displayStore);

const tracks = ref<TrackDto[]>([]);
const isPlaylist = ref(false);
watch(selectedAlbumPlaylist, async a => {
    refreshTracks();
    isPlaylist.value = a?.type == TYPE_PLAYLIST;
});

function isTrackFromSamePlaylist(): boolean {
    return playerStore.playingTrack != undefined && selectedAlbumPlaylist != undefined
        && playerStore.playingTrack.albumId == selectedAlbumPlaylist.value?.id
        && playerStore.playingTrack.albumName == selectedAlbumPlaylist.value?.name;
}

function togglePlay() {
    if (isTrackFromSamePlaylist()) {
        playerStore.togglePlay();
    } else {
        playerStore.play(tracks.value.at(0)!, selectedAlbumPlaylist.value!);
    }
}

function refreshTracks() {
    getTracks(selectedAlbumPlaylist.value!).then(trks => tracks.value = trks);
}
</script>

<template>
    <section class="flex flex-col gap-4 ml-4">

        <figure class="flex gap-2 mt-4">
            <div>
                <img class="min-w-48 max-w-48"
                    :src="selectedAlbumPlaylist?.image ? selectedAlbumPlaylist.image : '/blank.png'" />
                <span class="text-sm capitalize">{{ capitalize(selectedAlbumPlaylist?.type) }}</span>
            </div>
            <figcaption class="flex flex-col">
                <strong class="underline underline-offset-8 text-lg mb-2">
                    {{ selectedAlbumPlaylist?.name ?? '' }}
                </strong>
                <!-- <span v-if=artist class="text-base">{{ artist?.name ?? '' }}</span> -->
            </figcaption>
        </figure>

        <div class="flex gap-2">

            <div class="flex items-center gap-2">
                <button class="btn btn-circle btn-xl btn-primary" @click=togglePlay()>
                    <Pause v-show="playerStore.isPlaying && isTrackFromSamePlaylist()" />
                    <Play v-show="!playerStore.isPlaying || !isTrackFromSamePlaylist()" />
                </button>
                <button class="btn btn-circle" :class="{ 'btn-neutral': playerStore.isShuffling }"
                    @click="playerStore.toggleShuffle()">
                    <Shuffle />
                </button>
            </div>

            <div v-show=isPlaylist class="flex items-center gap-2">
                <button class="btn btn-circle btn-neutral" onclick="song_list_add_song_dialog.showModal()">
                    <CirclePlus />
                </button>
                <button class="btn btn-circle btn-neutral" onclick="song_list_edit_playlist_dialog.showModal()">
                    <FolderPen />
                </button>
                <button class="btn btn-circle btn-neutral" onclick="song_list_dialog.showModal()">
                    <FolderX />
                </button>
            </div>

        </div>

        <table class="w-full">
            <thead class="text-lg">
                <tr>
                    <th>
                        <span class="flex justify-center items-center gap-2 w-full">
                            <Hash />
                        </span>
                    </th>
                    <th>
                        <span class="flex justify-center items-center gap-2 w-full">
                            <span>Title</span>
                        </span>
                    </th>
                    <th>
                        <span class="flex justify-center items-center gap-2 w-full">
                            <DiscAlbum />
                            <span>Album</span>
                        </span>
                    </th>
                    <th>
                        <span class="flex justify-center items-center gap-2 w-full">
                            <Clock />
                            <span>Length</span>
                        </span>
                    </th>
                    <th v-if=isPlaylist></th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="track in tracks" class="hover:bg-base-300"
                    :class="{ 'bg-base-300': track.id == playerStore.playingTrack?.id }">

                    <td>
                        <button class="btn btn-circle btn-ghost"
                            @click="playerStore.toggleTrack(track, selectedAlbumPlaylist!)">
                            <Pause v-show="playerStore.isPlaying && track.id == playerStore.playingTrack?.id" />
                            <Play
                                v-show="track.id != playerStore.playingTrack?.id || (playerStore.htmlPlayer?.paused)" />
                        </button>
                    </td>

                    <td>{{ track.name }}</td>
                    <td>{{ track.albumName }}</td>
                    <td>{{ formatPlaybackTime(track.duration as number) }}</td>
                    <td v-if=isPlaylist>
                        <button class="btn btn-circle btn-ghost" @click="playlistStore.deleteTrackFromPlaylist({
                            trackId: track.id!, playlistId: (selectedAlbumPlaylist as PlaylistDto).id!
                        })">
                            <CircleMinus />
                        </button>
                    </td>
                </tr>
            </tbody>
        </table>

    </section>

    <dialog id="song_list_dialog" class="modal">
        <div class="modal-box bg-base-300 text-base-content">
            <h3 class="text-lg">
                <strong>Delete Playlist?</strong>
            </h3>

            <div class="divider"></div>
            <div class="flex justify-evenly">
                <span>Playlist name:</span>
                <span>{{ selectedAlbumPlaylist?.name! }}</span>
            </div>

            <form class="modal-action" method="dialog">
                <button class="btn btn-neutral"
                    @click="playlistStore.deletePlaylist({ playlistId: selectedAlbumPlaylist?.id! })">
                    <FolderX />
                    Delete
                </button>
                <button class="btn btn-neutral">
                    <CircleX />
                    Cancel
                </button>
            </form>
        </div>

    </dialog>

    <CreateEditPlaylistDialog id="song_list_edit_playlist_dialog" type="edit" @on-tracks-added-removed=refreshTracks()></CreateEditPlaylistDialog>
    <SearchDialog id="song_list_add_song_dialog" :only-tracks="true" :can-keyboard-shortcut="false"></SearchDialog>

</template>