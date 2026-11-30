<script setup lang="ts">
import { KeepAlive, Suspense } from 'vue';
import { RouterView } from 'vue-router';
</script>

<template>
    <RouterView v-slot="{ Component }">
        <KeepAlive include="Home">
            <Suspense>
                <template #default>
                    <component :is="Component"></component>
                </template>
                <template #fallback>
                    <p>TODO: waiting...</p>
                </template>
            </Suspense>
        </KeepAlive>
    </RouterView>
</template>
