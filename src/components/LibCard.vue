<script setup lang="ts">
import type { GetSearch200ResponseInner } from '@/scripts/api';
import { useDisplayStore } from '@/stores/display';
import { Play } from '@lucide/vue';
import { ref } from 'vue';

const props = defineProps<{
    entry: GetSearch200ResponseInner
    skeleton: boolean
}>();

const displayStore = useDisplayStore();
const onHover = ref(false);
</script>

<template>
    <figure class="max-w-32 bg-base-300" @mouseover="onHover = true" @mouseout="onHover = false">

        <div class="relative mb-1 ">

            <template v-if="skeleton">
                <div class="w-32 h-32 bg-base-200"></div>
            </template>

            <template v-else>
                <img class="min-w-32 max-w-32" :src="entry.image ? entry.image : '/blank.png'"
                    @click="displayStore.display(entry)" />
                <button class="btn btn-neutral btn-circle absolute right-1 bottom-1" v-show="onHover"
                    @click="displayStore.display(entry)">
                    <Play />
                </button>
            </template>

        </div>

        <template v-if="skeleton">
            <div class="flex flex-col gap-2">
                <div class="bg-base-300 w-24 h-4"></div>
                <div class="bg-base-300 w-32 h-4"></div>
            </div>
        </template>

        <template v-else>
            <figcaption class="text-small" :class="{ 'bg-base-300': skeleton }">
                {{ entry.name }}
            </figcaption>
        </template>

    </figure>
</template>
