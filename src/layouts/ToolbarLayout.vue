<script setup lang="ts">
import { formatPlaybackTime, LoopType } from '@/scripts/shared';
import { usePlayerStore } from '@/stores/player';
import { Pause, Play, Repeat, Repeat1, RepeatOff, Shuffle, SkipBack, SkipForward, Volume, Volume1, Volume2, VolumeX } from '@lucide/vue';
import { ref, useTemplateRef, watch } from 'vue';
import BaseLayout from './BaseLayout.vue';

const playerStore = usePlayerStore();
const audioPlayer = useTemplateRef<HTMLMediaElement>('audio-player');
watch(audioPlayer, v => {
    if (v) {
        playerStore.init(v);
    }
}, { immediate: true });

const volume = ref(1.0);
watch(volume, v => {
    if (playerStore.htmlPlayer) {
        playerStore.htmlPlayer.volume = Math.min(Math.max(v, 0.0), 1.0);
    }
}, { immediate: true });
</script>

<template>
    <BaseLayout>
        <div class="flex flex-col grow">
            <div class="flex justify-center grow">
                <slot></slot>
            </div>

            <div class="navbar h-32 bg-base-300">

                <audio ref="audio-player"></audio>

                <div class="navbar-start flex items-center gap-2">
                    <img class="h-16 ml-4"
                        :src="playerStore.playingTrack?.image ? playerStore.playingTrack.image : '/blank.png'" />
                    <div class="flex flex-col">
                        <strong>{{ playerStore.playingTrack?.name }}</strong>
                        <span>{{ playerStore.playingTrack?.albumName }}</span>
                    </div>
                </div>

                <div class="navbar-center flex flex-col gap-2">
                    <div class="flex gap-2 items-center">
                        <button class="btn btn-circle" :class="{ 'btn-neutral': playerStore.isShuffling }"
                            @click="playerStore.toggleShuffle()">
                            <Shuffle />
                        </button>
                        <button class="btn btn-circle btn-neutral" @click="playerStore.playPrev()">
                            <SkipBack class="" />
                        </button>
                        <button class="btn btn-circle btn-xl btn-primary" @click="playerStore.togglePlay()">
                            <Pause v-show="playerStore.isPlaying" />
                            <Play v-show="!playerStore.isPlaying" />
                        </button>
                        <button class="btn btn-circle btn-neutral" @click="playerStore.playNext()">
                            <SkipForward />
                        </button>
                        <button class="btn btn-circle" :class="{ 'btn-neutral': playerStore.loopType != LoopType.OFF, }"
                            @click="playerStore.setLoopType()">
                            <RepeatOff v-show="playerStore.loopType == LoopType.OFF" />
                            <Repeat v-show="playerStore.loopType == LoopType.ALL" />
                            <Repeat1 v-show="playerStore.loopType == LoopType.SINGULAR" />
                        </button>
                    </div>

                    <div class="flex items-center gap-2 text-base-content">
                        <span>{{ formatPlaybackTime(playerStore.htmlPlayer?.currentTime ?? 0.0) }}</span>
                        <progress class="progress w-96" :value="playerStore.progress" max="1.0"></progress>
                        <span>{{ formatPlaybackTime(playerStore.htmlPlayer?.duration ?? 0.0) }}</span>
                    </div>
                </div>

                <span class="navbar-end gap-2">
                    <VolumeX v-show="volume == 0" />
                    <Volume v-show="volume > 0 && volume <= 33" />
                    <Volume1 v-show="volume > 33 && volume <= 66" />
                    <Volume2 v-show="volume > 66" />

                    <input type="range" min="0.0" max="1.0" step="0.1" value="1.0" class="range range-xs w-32 mr-4"
                        v-model="volume" />
                </span>

            </div>

        </div>
    </BaseLayout>
</template>