import type { AlbumDto, PlaylistDto, TrackDto } from "@/scripts/api";
import { Player } from "@/scripts/shared";
import { defineStore } from "pinia";
import { ref } from "vue";


export const usePlayerStore = defineStore('player', () => {

    const player = new Player();
    const htmlPlayer = ref<HTMLMediaElement | undefined>(undefined);

    const playingTrack = ref<TrackDto | undefined>(undefined);
    const isPlaying = ref(false);
    const isShuffling = ref(false);
    const loopType = ref(player.loopType);
    const progress = ref(0.0);

    function init(audioPlayer: HTMLMediaElement) {
        htmlPlayer.value = audioPlayer;
        audioPlayer.addEventListener('play', () => isPlaying.value = true);
        audioPlayer.addEventListener('pause', () => isPlaying.value = false);
        audioPlayer.addEventListener('ended', () => playingTrack.value = undefined);
        audioPlayer.addEventListener('timeupdate', () =>
            progress.value = Number.isFinite(audioPlayer.currentTime) && Number.isFinite(audioPlayer.duration)
                ? audioPlayer.currentTime / audioPlayer.duration
                : 0.0
        );
        player.init(audioPlayer);
    }

    async function play(track: TrackDto, source?: AlbumDto | PlaylistDto) {
        await player.play(track, source);
        playingTrack.value = track;
    }

    async function playPrev() {
        await play(player.getPrev());
    }

    async function playNext() {
        await play(player.getNext());
    }

    function toggleShuffle() {
        isShuffling.value = player.toggleShuffle();
    }

    function togglePlay() {
        if (isPlaying.value) {
            htmlPlayer.value?.pause();
        } else {
            htmlPlayer.value?.play();
        }
    }

    async function toggleTrack(track: TrackDto, source: AlbumDto | PlaylistDto) {
        if (playingTrack.value?.id != track.id || htmlPlayer.value?.ended) {
            play(track, source);
        } else {
            togglePlay();
        }
    }

    function setLoopType() {
        loopType.value = Player.loopTypes[(Player.loopTypes.indexOf(loopType.value) + 1) % Player.loopTypes.length]!;
        player.setLoopType(loopType.value);
    }

    return {
        player,
        htmlPlayer,
        playingTrack,
        isPlaying,
        isShuffling,
        loopType,
        progress,
        init,
        play,
        playPrev,
        playNext,
        toggleShuffle,
        toggleTrack,
        togglePlay,
        setLoopType,
    }
});