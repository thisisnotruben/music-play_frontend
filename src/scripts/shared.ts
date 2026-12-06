import { useAuthStore } from '@/stores/auth';
import { useExploreStore } from '@/stores/explore';
import { usePlaylistStore } from '@/stores/playlist';
import { Configuration, SearchControllerApi, type AlbumDto, type GetSearch200ResponseInner, type GetSearchRequest, type PlaylistDto, type TrackDto } from './api/index';

export const TYPE_ARTIST = "ARTIST";
export const TYPE_ALBUM = "ALBUM";
export const TYPE_TRACK = "TRACK";
export const TYPE_PLAYLIST = "PLAYLIST";

export const config = new Configuration({
    basePath: import.meta.env.VITE_API_URL,
    accessToken: () => useAuthStore().token ?? '',
});

export function formatPlaybackTime(seconds: number): string {
    return Number.isNaN(seconds) ?
        '00:00'
        : Math.floor(seconds / 60).toString().padStart(2, '0')
            .concat(':')
            .concat(Math.floor(seconds % 60).toString().padStart(2, '0'));
}

export function capitalize(input?: string): string {
    if (!input) {
        return '';
    }

    let lower = input.toLowerCase();
    return lower[0]!.toUpperCase().concat(lower.slice(1));
}

export const LoopType = {
    OFF: 0,
    ALL: 1,
    SINGULAR: 2,
}

export async function getTracks(source: AlbumDto | PlaylistDto): Promise<TrackDto[]> {
    switch (source?.type ?? '') {
        case TYPE_ALBUM:
            return await useExploreStore().getTracks({ albumId: (source as AlbumDto).id! });
        case TYPE_PLAYLIST:
            return usePlaylistStore().getPlaylistById((source as PlaylistDto).id!).tracks!;
        default:
            return [];
    }
}

function fisherYatesShuffle(arr: Array<TrackDto | undefined>) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function mod(v1: number, v2: number): number {
    return ((v1 % v2) + v2) % v2;
}

export class Player {

    static loopTypes = [LoopType.ALL, LoopType.SINGULAR, LoopType.OFF];

    player: HTMLMediaElement | null = null;
    source: AlbumDto | PlaylistDto | null = null;
    isShuffling = false;

    private preShuffledTracks: TrackDto[] = [];
    private tracks: TrackDto[] = [];
    private currTrackIndex = 0;
    loopType = LoopType.OFF;

    init(player: HTMLMediaElement) {
        this.player = player;

        this.player.addEventListener('ended', () => {
            if (this.loopType == LoopType.ALL) {
                this.play(this.getNext());
            }
        });
        document.dispatchEvent(new CustomEvent('playerSet', { detail: player }));
    }

    setLoopType(loopType: number) {
        if (this.player) {
            this.player.loop = loopType == LoopType.SINGULAR;
            this.loopType = loopType;
        }
    }

    toggleShuffle(): boolean {
        if (this.isShuffling) {
            this.tracks = this.preShuffledTracks;
        } else {
            this.tracks = fisherYatesShuffle([...this.preShuffledTracks]) as TrackDto[];
        }
        this.isShuffling = !this.isShuffling;
        return this.isShuffling;
    }

    async play(track: TrackDto, source?: AlbumDto | PlaylistDto) {
        if (!this.player) {
            return;
        }

        if (source) {
            if (this.source != source) {
                this.source = source;
                this.tracks = await getTracks(source);
                this.preShuffledTracks = [...this.tracks];
            } else {
                this.currTrackIndex = this.tracks.indexOf(track!);
            }
        }

        if (track.id == -1 && this.tracks.length > 0) {
            track = this.tracks.at(0)!;
        }

        this.player.src = track.audio!;
        await this.player.play();
    }

    reset() {
        this.currTrackIndex = 0;
        if (this.isShuffling) {
            this.toggleShuffle();
        }
    }

    getPrev(): TrackDto {
        if (this.loopType != LoopType.SINGULAR) {
            this.currTrackIndex--;
            switch (this.loopType) {
                case LoopType.OFF:
                    this.currTrackIndex = Math.max(this.currTrackIndex, 0);
                    break;
                case LoopType.ALL:
                    this.currTrackIndex = mod(this.currTrackIndex, this.tracks.length);
                    break;
            }
        }
        return this.tracks[this.currTrackIndex]!;
    }

    getNext(): TrackDto {
        if (this.loopType != LoopType.SINGULAR) {
            this.currTrackIndex++;
            switch (this.loopType) {
                case LoopType.OFF:
                    this.currTrackIndex = Math.min(this.currTrackIndex, this.tracks.length - 1);
                    break;
                case LoopType.ALL:
                    this.currTrackIndex = mod(this.currTrackIndex, this.tracks.length);
                    break;
            }
        }
        return this.tracks[this.currTrackIndex]!
    }
}

class SearchService {

    constructor(private api = new SearchControllerApi(config)) { }

    async getSearch(requestParameters: GetSearchRequest): Promise<GetSearch200ResponseInner[]> {
        return await this.api.getSearch(requestParameters);
    }
}

export const searchService = new SearchService();