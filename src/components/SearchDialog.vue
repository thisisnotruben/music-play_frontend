<script setup lang="ts">
import type { GetSearch200ResponseInner } from '@/scripts/api/index.ts';
import { searchService } from '@/scripts/shared.ts';
import { Search, X } from '@lucide/vue';
import { useKeyModifier, useMagicKeys, watchDebounced } from '@vueuse/core';
import { ref, useTemplateRef, watch, watchEffect } from 'vue';
import LibEntry from './LibEntry.vue';

const props = defineProps<{
    id: string
    onlyTracks: boolean
    canKeyboardShortcut: boolean
}>();

const searchText = ref('');
const searchFilters = ref<string[]>([]);
const searchResults = ref<GetSearch200ResponseInner[]>([]);
async function search() {
    searchResults.value = await searchService.getSearch(
        { query: searchText.value, filter: props.onlyTracks ? ['track'] : searchFilters.value });
}
watchDebounced(searchText, () => search(), { debounce: 500, maxWait: 1000 });
watch(searchFilters, () => search());

const ctrlMod = useKeyModifier('Control');
const { k, escape } = useMagicKeys();
const popupSeachEntry = useTemplateRef('popup-seach-entry');
watchEffect(() => {
    if (!props.canKeyboardShortcut) {
        return;
    }
    if (ctrlMod.value && k?.value) {
        dialogVisibility(true);
        popupSeachEntry.value?.focus();
    } else if (escape?.value) {
        dialogVisibility(false);
    }
});

document.onkeydown = function (e: KeyboardEvent) {
    if (props.canKeyboardShortcut && e.ctrlKey && e.key.toLowerCase() === 'k') {
        e.preventDefault();
    }
};

function dialogVisibility(show: boolean) {
    const method = show ? 'showModal();' : 'close();';
    eval(`document.querySelector('#${props.id}').${method}`);
}
</script>

<template>
    <dialog :id="id" class="modal">
        <div class="modal-box w-192 bg-base-300 text-base-content flex flex-col gap-2">

            <label class="input w-full">
                <Search />
                <input type="text" placeholder="What do you want to play?" v-model="searchText"
                    ref="popup-seach-entry" />
            </label>

            <form v-if="!onlyTracks" class="flex justify-end gap-1">
                <input class="btn btn-base" type="checkbox" aria-label="Artist" value="artist" v-model="searchFilters" />
                <input class="btn btn-base" type="checkbox" aria-label="Album" value="album" v-model="searchFilters" />
                <input class="btn btn-base" type="checkbox" aria-label="Track" value="track" v-model="searchFilters" />
                <button class="btn btn-base" type="reset" @click="searchFilters = []">
                    <X />
                </button>
            </form>

            <div class="divider"></div>

            <ul class="menu w-full">
                <li v-for="v in searchResults" :key="v.name">
                    <LibEntry :entry="v" :is-search-result="true" :is-search-result-add-track="onlyTracks"
                        @on-entry-selected="dialogVisibility(false)"
                        @on-add-track-to-playlist="dialogVisibility(false)">
                    </LibEntry>
                </li>
            </ul>

        </div>

        <form method="dialog" class="modal-backdrop"></form>

    </dialog>
</template>