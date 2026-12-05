<script setup lang="ts">
import { useDisplayStore } from '@/stores/display';
import { usePlaylistStore } from '@/stores/playlist';
import { CircleX, FolderPen, Save } from '@lucide/vue';
import { storeToRefs } from 'pinia';
import { ref, watch } from 'vue';

const props = defineProps<{
    type: 'create' | 'edit'
    id: string
}>();

const emit = defineEmits({
    onTracksAddedRemoved() { },
});

const playlistStore = usePlaylistStore();
const displayStore = useDisplayStore();

const { selectedPlayList } = storeToRefs(displayStore);


const formId = props.id.concat('-form');
const formInputFileId = props.id.concat('-file-input');

const enteredPlaylistName = ref('');
const enteredCoverImg = ref({ path: '', pathData: new Blob(), isLocal: false });

const defaultImages = ['/blue.jpg', '/green.jpg', '/red.jpg', '/yellow.jpg'];
const enteringCoverImg = ref(false);
watch(enteringCoverImg, v => {
    if (!v) {
        (document.querySelector('#'.concat(formInputFileId)) as HTMLInputElement).value = '';
        enteredCoverImg.value.path = '';
    }
})

function onFileSelected(e: Event) {
    let files = (e.target as HTMLInputElement).files
    if (files instanceof FileList && files.length > 0) {
        let file = files[0] as File;
        enteredCoverImg.value = {
            path: URL.createObjectURL(file),
            pathData: file,
            isLocal: false,
        }
    }
}

async function getDefaultImg(path: string) {
    let blob = await (await fetch(path)).blob();
    enteredCoverImg.value = {
        path: path,
        pathData: new File([blob], path, { type: blob.type }),
        isLocal: true,
    }
}

async function createPlaylist() {
    await playlistStore.createPlaylist({
        playlistName: enteredPlaylistName.value,
        file: enteringCoverImg.value ? enteredCoverImg.value.pathData : undefined,
        isLocalImage: enteredCoverImg.value.isLocal,
    });
    emit('onTracksAddedRemoved');

    // TODO: add validations here then close
    eval(`document.querySelector('#${props.id}').close();`);
    cleanUp();
}

async function editPlaylist() {
    if (selectedPlayList) {
        await playlistStore.editPlaylist({
            playlistId: selectedPlayList.value?.id!,
            newName: enteredPlaylistName.value,
            file: enteringCoverImg.value ? enteredCoverImg.value.pathData : undefined,
            isLocalImage: enteredCoverImg.value.isLocal,
        });
        emit('onTracksAddedRemoved');

        // TODO: add validations here then close
        eval(`document.querySelector('#${props.id}').close();`);
        cleanUp();
    }
}

function cleanUp() {
    enteredPlaylistName.value = '';
    enteringCoverImg.value = false;
}
</script>

<template>
    <dialog :id="id" class="modal">

        <div class="modal-box bg-base-300 text-base-content">
            <h3 class="text-lg">
                <strong v-if="type == 'create'">Create Playlist</strong>
                <strong v-else>Edit Playlist</strong>
            </h3>
            <div class="divider"></div>



            <form @submit.prevent="type == 'create' ? createPlaylist() : editPlaylist()" :id="formId"
                class="flex flex-col gap-2">
                <fieldset class="fieldset">
                    <legend class="fieldset-legend">Playlist name</legend>
                    <label class="input w-full">
                        <FolderPen />
                        <input type="text" placeholder="Enter playlist name" v-model="enteredPlaylistName" />
                    </label>
                </fieldset>

                <fieldset class="fieldset flex flex-col gap-2">
                    <legend class="fieldset-legend">
                        Upload playlist cover
                    </legend>

                    <input type="checkbox" class="toggle" v-model="enteringCoverImg" />
                    <div class="flex flex-col gap-2" :class="{ 'invisible': !enteringCoverImg }">



                        <div class="flex gap-2">
                            <span v-for="i in defaultImages" @click=getDefaultImg(i) class="w-16">
                                <img :src="i" />
                            </span>
                        </div>

                        <input :id="formInputFileId" type="file" accept="image/*" class="file-input w-full"
                            @change="e => onFileSelected(e)" />

                        <img :src="enteredCoverImg.path" class="w-16 h-16 ml-4"
                            :class="{ 'invisible': enteredCoverImg.path.length == 0 }" />
                    </div>

                </fieldset>
            </form>

            <form class="modal-action mt-4" method="dialog">
                <button class="btn btn-neutral" type="submit" :form="formId">
                    <Save />
                    <span v-if="type == 'create'">Create</span>
                    <span v-else>Edit</span>
                </button>
                <button class="btn btn-base" @click="cleanUp()">
                    <CircleX />
                    <span>Cancel</span>
                </button>
            </form>
        </div>

    </dialog>
</template>