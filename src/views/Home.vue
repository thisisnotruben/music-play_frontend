<script setup lang="ts">
import CreateEditPlaylistDialog from '@/components/CreateEditPlaylistDialog.vue';
import HomeMainTabSection from '@/components/HomeMainTabSection.vue';
import LibEntry from '@/components/LibEntry.vue';
import SongList from '@/components/SongList.vue';
import ToolbarLayout from '@/layouts/ToolbarLayout.vue';
import type { AlbumDto, ArtistDto, GetSearch200ResponseInner, PlaylistDto } from '@/scripts/api';
import { TYPE_PLAYLIST } from '@/scripts/shared';
import { useDisplayStore } from '@/stores/display';
import { useExploreStore } from '@/stores/explore.ts';
import { usePlaylistStore } from '@/stores/playlist';
import { CirclePlus, EighthNotes, FolderOpen, Search, Telescope } from '@lucide/vue';
import { storeToRefs } from 'pinia';
import { ref, watch } from 'vue';

const playlistStore = usePlaylistStore();
const exploreStore = useExploreStore();
const displayStore = useDisplayStore();

await playlistStore.init();
await exploreStore.init();

const { playlists } = storeToRefs(playlistStore);

const { selectedArtist, selectedAlbumPlaylist } = storeToRefs(displayStore);

const selectArtistTab = ref(false);
const selectAlbumPlaylistTab = ref(false);
watch(selectedAlbumPlaylist, async a => {
    switch (a?.type) {
        case TYPE_PLAYLIST:
            selectedArtist.value = undefined;
            break;
    }
    selectAlbumPlaylistTab.value = a != undefined;
});

const artistAlbums = ref<GetSearch200ResponseInner[]>([]);
watch(selectedArtist, async a => {
    selectArtistTab.value = a != undefined;
    artistAlbums.value = a == undefined ? []
        : await exploreStore.getAlbums({ artistId: (a as ArtistDto).id! }) as GetSearch200ResponseInner[];

    if (a && (selectedAlbumPlaylist.value as AlbumDto)?.artistId != a.id) {
        selectedAlbumPlaylist.value = undefined;
    }
});
</script>

<template>
    <ToolbarLayout>
        <!-- Aside -->
        <aside class="bg-base-200 text-base-content w-96 max-w-80">
            <ul class="menu gap-2 w-full">
                <li>
                    <button class="btn btn-base w-full" onclick="home_nav_dialog.showModal()">
                        <CirclePlus />
                        Create Playlist
                    </button>
                </li>
                <li>
                    <label class="input">
                        <Search />
                        <input class="w-full" type="text" placeholder="Search in your library" />
                    </label>
                </li>
                <li v-for="p in playlists" :key="(p as PlaylistDto).id">
                    <LibEntry :entry="p"></LibEntry>
                </li>
            </ul>
        </aside>
        <CreateEditPlaylistDialog id="home_nav_dialog" type="create"></CreateEditPlaylistDialog>

        <!-- Main -->
        <div class="w-full bg-base-200">
            <section class="tabs tabs-box pt-2">

                <label class="tab gap-2 ">
                    <!--  @click="selected = undefined" -->
                    <input type="radio" name="my_tabs_2" checked ref="explore-tab"
                        @click="selectArtistTab = false; selectAlbumPlaylistTab = false" />
                    <Telescope />
                    <span>Explore</span>
                </label>
                <div class="tab-content">
                    <HomeMainTabSection header="Explore" title="Artists" :entries="exploreStore.artists!">
                    </HomeMainTabSection>
                </div>

                <label class="tab gap-2" v-show="selectedArtist != undefined">
                    <input type="radio" name="my_tabs_2" :checked="selectArtistTab"
                        @click="selectAlbumPlaylistTab = false" />
                    <FolderOpen />
                    <span>{{ selectedArtist?.name }}</span>
                </label>
                <div class="tab-content">
                    <HomeMainTabSection :header="selectedArtist?.name ?? ''" title="Albums" :entries=artistAlbums>
                    </HomeMainTabSection>
                </div>

                <label class="tab gap-2" v-show="selectedAlbumPlaylist != undefined">
                    <input type="radio" name="my_tabs_2" :checked="selectAlbumPlaylistTab"
                        @click="selectArtistTab = false" />
                    <EighthNotes />
                    <span>{{ selectedAlbumPlaylist?.name }}</span>
                </label>
                <div class="tab-content">
                    <SongList></SongList>
                </div>

            </section>
        </div>
    </ToolbarLayout>
</template>
