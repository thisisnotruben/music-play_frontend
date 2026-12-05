<script setup lang="ts">
import type { PlaylistDto, TrackDto } from '@/scripts/api';
import { capitalize } from '@/scripts/shared';
import { useDisplayStore } from '@/stores/display';
import { usePlaylistStore } from '@/stores/playlist';
import { CirclePlus } from '@lucide/vue';

const displayStore = useDisplayStore();
const playlistStore = usePlaylistStore();

const props = defineProps<{
    entry: PlaylistDto | TrackDto
    isSearchResult?: boolean
    isSearchResultAddTrack?: boolean
}>();

const emit = defineEmits({
    onAddTrackToPlaylist() { },
    onEntrySelected() { },
});

function addTrackToPlaylist() {
    playlistStore.addTrackToPlaylist({ trackId: props.entry.id!, playlistId: displayStore.selectedPlayList?.id! });
    emit('onAddTrackToPlaylist');
}

function display() {
    displayStore.display(props.entry);
    emit('onEntrySelected');
}
</script>

<template>
    <figure class="flex items-center gap-2 w-full" @click="display()">

        <img class="w-12 ml-4" :src="entry.image ? entry.image : '/blank.png'" />

        <figcaption v-if="isSearchResult" class="flex items-center grow">
            <div class="flex flex-col justify-between grow">
                <strong >{{ capitalize(entry.type) }}</strong>
                <span>{{ entry.name }}</span>
            </div>

            <button v-if="isSearchResultAddTrack" class="btn btn-circle btn neutral" @click=addTrackToPlaylist()>
                <CirclePlus />
            </button>
            <span v-else class="capitalize">{{ capitalize(entry.type) }}</span>
        </figcaption>

        <figcaption v-else class="flex flex-col grow">
            <strong class="truncate max-w-48">{{ entry.name }}</strong>
            <span class="capitalize">{{ capitalize(entry.type) }}</span>
        </figcaption>

    </figure>
</template>
