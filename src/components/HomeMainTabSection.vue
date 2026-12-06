<script setup lang="ts">
import type { GetSearch200ResponseInner } from '@/scripts/api/index.ts';
import LibCard from './LibCard.vue';

const props = defineProps<{
    header: string;
    title: string;
    entries: GetSearch200ResponseInner[];
}>();
</script>

<template>
    <ul class="list overflow-auto h-180">
        <li class="list-row flex flex-col">

            <h2 class="text-xl underline underline-offset-8"><strong>{{ header }}</strong></h2>

            <div class="flex items-center gap-2">
                <h3 class="text-lg">
                    <strong>{{ title }}</strong>
                </h3>
            </div>

            <div class="flex flex-wrap gap-2">
                <LibCard v-for="entry in entries" :entry="entry" :skeleton="false"></LibCard>
            </div>
        </li>
    </ul>
</template>
