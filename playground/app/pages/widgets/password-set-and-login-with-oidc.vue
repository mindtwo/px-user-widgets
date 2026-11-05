<script setup lang="ts">
definePageMeta({ layout: 'auth' })

const route = useRoute()

const token = ref(String(route.query.token ?? ''))
const { events, log, clear } = useWidgetEventLog()

const widget = ref<{ attrs: Record<string, string> } | null>(null)
</script>

<template>
    <div class="stack">
        <div>
            <h1><code>px-user-password-set-and-login-with-oidc</code></h1>
            <p class="lede">
                Sets the password, then logs in via Authorization Code + PKCE. No success
                event: the iframe redirects to <code>/callback</code>, which exchanges the code.
            </p>
        </div>

        <div class="card">
            <PxTokenField
                v-model="token"
                label="data-token — token from the mailed link"
                hint="Required: the widget throws when the token is missing."
            />

            <PxPasswordSetAndLoginWithOidc
                v-if="token"
                ref="widget"
                container-id="playground-password-set-and-login-with-oidc"
                :token="token"
                @error="log('error', $event)"
                @reset="log('reset', $event)"
                @mounted="log('mounted', $event)"
            />

            <PxWidgetAttrs v-if="widget?.attrs" :attrs="widget.attrs" />
        </div>

        <PxWidgetEventLog :events="events" @clear="clear" />
    </div>
</template>
