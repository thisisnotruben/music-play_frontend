<script setup lang="ts">
import BaseLayout from '@/layouts/BaseLayout.vue';
import { useAuthStore } from '@/stores/auth';
import { Info, LogIn } from '@lucide/vue';

function presentLogin() {
    useAuthStore().login(window.location.origin.concat('/home'));
}

const isDemo: boolean = import.meta.env.VITE_IS_DEMO;
const user = import.meta.env.VITE_DEMO_USER;
const pass = import.meta.env.VITE_DEMO_PASS;
</script>

<template>
    <BaseLayout :show-header-widgets="false">
        <div class="flex flex-col items-center justify-center h-full">

            <div class="flex flex-col bg-base-300 text-base-content w-64 p-6">
                <h2 class="text-lg text-center"><strong>Music play</strong></h2>

                <div class="divider"></div>

                <button class="btn btn-primary" @click="presentLogin()">
                    <LogIn />Login
                </button>
            </div>

            <div v-if="isDemo" role="alert" class="alert alert-info m-4">
                <Info />
                <p>
                    This is a demo. Login with <strong>{{ user }}/{{ pass }}</strong>.
                    You may or not be logged out if someone logs out.
                </p>
            </div>

        </div>
    </BaseLayout>
</template>