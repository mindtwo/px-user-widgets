<script setup lang="ts">
definePageMeta({ layout: 'auth' })

const route = useRoute()

const forgotPasswordCode = ref(String(route.query.code ?? ''))
const username = ref(String(route.query.username ?? ''))
const { events, log, clear } = useWidgetEventLog()

const widget = ref<{ attrs: Record<string, string> } | null>(null)
</script>

<template>
    <div class="stack">
        <div>
            <h1><code>px-user-password-set-by-forgot-password-code-login-with-oidc</code></h1>
            <p class="lede">
                Sets the password for a forgot-password code, then logs in via Authorization
                Code + PKCE. No success event: the iframe redirects to <code>/callback</code>,
                which exchanges the code.
            </p>
        </div>

        <div class="card">
            <PxTokenField
                v-model="forgotPasswordCode"
                label="data-forgot-password-code"
                hint="Required: the code from the reset link or email."
            />

            <PxTokenField
                v-model="username"
                label="data-username"
                hint="Required: the username the code was issued for."
            />

            <PxPasswordSetByCodeLoginWithOidc
                v-if="forgotPasswordCode && username"
                ref="widget"
                container-id="playground-password-set-by-code-login-with-oidc"
                :forgot-password-code="forgotPasswordCode"
                :username="username"
                @error="log('error', $event)"
                @reset="log('reset', $event)"
                @mounted="log('mounted', $event)"
            />

            <PxWidgetAttrs v-if="widget?.attrs" :attrs="widget.attrs" />
        </div>

        <PxWidgetEventLog :events="events" @clear="clear" />
    </div>
</template>
